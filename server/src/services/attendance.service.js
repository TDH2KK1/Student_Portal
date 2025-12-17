const { Op } = require('sequelize');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { Attendance, StudentOpenCourses, OpenCourse, User, Course } = require('../models/associations');

class AttendanceService {
    /**
     * Lấy danh sách điểm danh theo học phần
     */
    async getAttendanceByOpenCourse(teacherId, openCourseId) {
        // Kiểm tra quyền giảng viên dạy học phần này
        const openCourse = await OpenCourse.findOne({
            where: { id: openCourseId, teacherId },
            include: [
                {
                    model: Course,
                    as: 'course',
                    attributes: ['id', 'courseName', 'courseCode'],
                },
                {
                    model: User,
                    as: 'teacher',
                    attributes: ['id', 'fullName'],
                },
            ],
        });

        if (!openCourse) {
            throw new NotFoundError('Không tìm thấy học phần hoặc bạn không có quyền truy cập');
        }

        // Lấy danh sách sinh viên đăng ký học phần
        const studentCourses = await StudentOpenCourses.findAll({
            where: { openCourseId },
            include: [
                {
                    model: User,
                    as: 'student',
                    attributes: ['id', 'fullName', 'studentCode'],
                },
                {
                    model: Attendance,
                    as: 'attendanceRecords',
                    order: [['sessionNumber', 'ASC']],
                },
            ],
        });

        // Tính số buổi học hiện tại (lấy max sessionNumber)
        const maxSession = await this.getMaxSessionNumber(openCourseId);

        return {
            openCourse: {
                id: openCourse.id,
                courseName: openCourse.course?.courseName,
                courseCode: openCourse.course?.courseCode,
                teacherName: openCourse.teacher?.fullName,
            },
            currentSession: maxSession,
            students: studentCourses.map((sc) => {
                // Tính số ngày vắng tích lũy mới nhất
                const sortedRecords = (sc.attendanceRecords || []).sort((a, b) => b.sessionNumber - a.sessionNumber);
                const latestAbsentDays = sortedRecords.length > 0 ? sortedRecords[0].absentDays : 0;

                return {
                    studentOpenCourseId: sc.id,
                    studentId: sc.student?.id,
                    studentCode: sc.student?.studentCode,
                    studentName: sc.student?.fullName,
                    absentDays: latestAbsentDays,
                    attendanceRecords: sc.attendanceRecords || [],
                };
            }),
        };
    }

    /**
     * Lưu/cập nhật điểm danh cho một buổi học
     */
    async saveAttendance(teacherId, openCourseId, attendanceData) {
        const { sessionNumber, attendanceDate, records } = attendanceData;

        // Kiểm tra quyền giảng viên
        const openCourse = await OpenCourse.findOne({
            where: { id: openCourseId, teacherId },
        });

        if (!openCourse) {
            throw new NotFoundError('Không tìm thấy học phần hoặc bạn không có quyền truy cập');
        }

        if (!records || !Array.isArray(records) || records.length === 0) {
            throw new BadRequestError('Dữ liệu điểm danh không hợp lệ');
        }

        const results = [];

        for (const record of records) {
            const { studentOpenCourseId, isPresent } = record;

            // Kiểm tra sinh viên có thuộc học phần không
            const studentCourse = await StudentOpenCourses.findOne({
                where: { id: studentOpenCourseId, openCourseId },
            });

            if (!studentCourse) {
                continue; // Bỏ qua nếu không tìm thấy
            }

            // Tính số ngày vắng mới
            const previousAbsentDays = await this.getAbsentDays(studentOpenCourseId, sessionNumber - 1);
            const newAbsentDays = isPresent ? previousAbsentDays : previousAbsentDays + 1;

            // Tìm hoặc tạo bản ghi điểm danh
            const [attendance, created] = await Attendance.findOrCreate({
                where: {
                    studentOpenCourseId,
                    sessionNumber,
                },
                defaults: {
                    isPresent,
                    absentDays: newAbsentDays,
                    attendanceDate,
                },
            });

            // Nếu đã tồn tại, cập nhật
            if (!created) {
                // Tính lại số ngày vắng nếu thay đổi trạng thái
                const wasPresent = attendance.isPresent;
                let updatedAbsentDays = newAbsentDays;

                // Nếu thay đổi từ có mặt -> vắng
                if (wasPresent && !isPresent) {
                    updatedAbsentDays = previousAbsentDays + 1;
                }
                // Nếu thay đổi từ vắng -> có mặt
                else if (!wasPresent && isPresent) {
                    updatedAbsentDays = previousAbsentDays;
                }

                await attendance.update({
                    isPresent,
                    absentDays: updatedAbsentDays,
                    attendanceDate,
                });

                // Cập nhật các buổi sau nếu có thay đổi
                if (wasPresent !== isPresent) {
                    await this.updateSubsequentAbsentDays(studentOpenCourseId, sessionNumber);
                }
            }

            results.push({
                studentOpenCourseId,
                sessionNumber,
                isPresent,
                absentDays: attendance.absentDays,
            });
        }

        return {
            message: 'Lưu điểm danh thành công',
            records: results,
        };
    }

    /**
     * Lấy số buổi học tiếp theo (tự động tăng)
     */
    async getNextSessionNumber(openCourseId) {
        const maxSession = await this.getMaxSessionNumber(openCourseId);
        return maxSession + 1;
    }

    /**
     * Lấy số buổi học lớn nhất hiện tại
     */
    async getMaxSessionNumber(openCourseId) {
        // Lấy tất cả studentOpenCourseId của học phần này
        const studentCourses = await StudentOpenCourses.findAll({
            where: { openCourseId },
            attributes: ['id'],
        });

        if (studentCourses.length === 0) {
            return 0;
        }

        const studentCourseIds = studentCourses.map((sc) => sc.id);

        const maxAttendance = await Attendance.findOne({
            where: {
                studentOpenCourseId: {
                    [Op.in]: studentCourseIds,
                },
            },
            order: [['sessionNumber', 'DESC']],
            attributes: ['sessionNumber'],
        });

        return maxAttendance ? maxAttendance.sessionNumber : 0;
    }

    /**
     * Lấy số ngày vắng của sinh viên đến buổi học cụ thể
     */
    async getAbsentDays(studentOpenCourseId, upToSession = null) {
        const whereCondition = { studentOpenCourseId };

        if (upToSession !== null && upToSession > 0) {
            whereCondition.sessionNumber = { [Op.lte]: upToSession };
        }

        const lastRecord = await Attendance.findOne({
            where: whereCondition,
            order: [['sessionNumber', 'DESC']],
            attributes: ['absentDays'],
        });

        return lastRecord ? lastRecord.absentDays : 0;
    }

    /**
     * Cập nhật số ngày vắng cho các buổi sau khi có thay đổi
     */
    async updateSubsequentAbsentDays(studentOpenCourseId, fromSession) {
        const allRecords = await Attendance.findAll({
            where: {
                studentOpenCourseId,
                sessionNumber: { [Op.gte]: fromSession },
            },
            order: [['sessionNumber', 'ASC']],
        });

        let runningAbsentDays = await this.getAbsentDays(studentOpenCourseId, fromSession - 1);

        for (const record of allRecords) {
            if (!record.isPresent) {
                runningAbsentDays++;
            }
            await record.update({ absentDays: runningAbsentDays });
        }
    }

    /**
     * Lấy lịch sử điểm danh của một sinh viên trong học phần
     */
    async getStudentAttendanceHistory(studentOpenCourseId) {
        const records = await Attendance.findAll({
            where: { studentOpenCourseId },
            order: [['sessionNumber', 'ASC']],
        });

        return records;
    }
}

module.exports = new AttendanceService();
