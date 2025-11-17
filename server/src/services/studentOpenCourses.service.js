const studentOpenCoursesModel = require('../models/studentOpenCourses.model');
const openCourseModel = require('../models/openCourse.model');
const userModel = require('../models/users.model');
const courseModel = require('../models/courses.model');
const majorModel = require('../models/majors.model');
const departmentModel = require('../models/departments.model');
const scheduleModel = require('../models/schedule.model');
const { BadRequestError, NotFoundError, ForbiddenError } = require('../core/error.response');

class StudentOpenCoursesService {
    async createStudentOpenCourse(studentId, data) {
        const createdList = [];
        const errors = [];

        for (const item of data) {
            try {
                // Kiểm tra openCourse có tồn tại không
                const openCourse = await openCourseModel.findByPk(item.id);
                if (!openCourse) {
                    errors.push({
                        courseId: item.id,
                        error: 'Không tìm thấy học phần mở',
                    });
                    continue;
                }

                // Kiểm tra xem sinh viên đã đăng ký môn này chưa
                const existingRegistration = await studentOpenCoursesModel.findOne({
                    where: {
                        studentId,
                        openCourseId: item.id,
                    },
                });

                if (existingRegistration) {
                    errors.push({
                        courseId: item.id,
                        courseName: item.courseName,
                        error: 'Bạn đã đăng ký môn học này rồi',
                    });
                    continue;
                }

                // Kiểm tra số lượng sinh viên đã đăng ký
                const registeredCount = await studentOpenCoursesModel.count({
                    where: { openCourseId: item.id },
                });

                if (registeredCount >= openCourse.maxStudents) {
                    errors.push({
                        courseId: item.id,
                        courseName: item.courseName,
                        error: 'Lớp học đã đầy',
                    });
                    continue;
                }

                // Kiểm tra openCourse có active không
                if (openCourse.status !== 'active') {
                    errors.push({
                        courseId: item.id,
                        courseName: item.courseName,
                        error: 'Học phần không còn mở đăng ký',
                    });
                    continue;
                }

                // Tạo đăng ký mới
                const studentOpenCourse = await studentOpenCoursesModel.create({
                    studentId,
                    openCourseId: item.id,
                    status: 'registered',
                    attendanceScore: null,
                    midtermScore: null,
                    finalScore: null,
                    totalScore: null,
                });

                createdList.push({
                    id: studentOpenCourse.id,
                    courseName: item.courseName,
                    courseCode: item.courseCode,
                });
            } catch (error) {
                errors.push({
                    courseId: item.id,
                    courseName: item.courseName,
                    error: error.message,
                });
            }
        }

        return {
            success: createdList,
            errors: errors,
            total: data.length,
            successCount: createdList.length,
            errorCount: errors.length,
        };
    }

    async getStudentOpenCourses(studentId) {
        const findUser = await userModel.findOne({ where: { id: studentId } });
        if (!findUser) {
            throw new NotFoundError('Không tìm thấy sinh viên');
        }

        const openCourses = await openCourseModel.findAll({
            where: {
                departmentId: findUser.departmentId,
                majorId: findUser.majorId,
                status: 'active',
            },
        });

        const data = await Promise.all(
            openCourses.map(async (openCourse) => {
                // Tìm xem sinh viên đã đăng ký môn này chưa
                const studentOpenCourse = await studentOpenCoursesModel.findOne({
                    where: { studentId, openCourseId: openCourse.id },
                });

                // Lấy thông tin course
                const course = await courseModel.findOne({ where: { id: openCourse.courseId } });

                // Lấy thông tin teacher
                const teacher = await userModel.findOne({ where: { id: openCourse.teacherId } });

                // Đếm số sinh viên đã đăng ký
                const registeredCount = await studentOpenCoursesModel.count({
                    where: { openCourseId: openCourse.id },
                });

                // Lấy lịch học của môn này
                const schedules = await scheduleModel.findAll({
                    where: {
                        openCourseId: openCourse.id,
                        status: 'active',
                    },
                    order: [
                        ['dayOfWeek', 'ASC'],
                        ['startTime', 'ASC'],
                    ],
                });

                // Format lịch học thành string dễ đọc
                const scheduleText =
                    schedules.length > 0
                        ? schedules.map((s) => `${s.dayOfWeek} (${s.startTime}-${s.endTime}) - ${s.room}`).join('; ')
                        : 'Chưa có lịch';

                return {
                    id: openCourse.id,
                    courseId: course.id, // ID của course gốc
                    courseCode: course.courseCode,
                    courseName: course.courseName,
                    credit: course.credit, // Tín chỉ
                    semester: openCourse.semester, // Học kỳ mở môn
                    teacherId: openCourse.teacherId,
                    teacherName: teacher?.fullName || 'N/A',
                    maxStudents: openCourse.maxStudents,
                    registeredCount: registeredCount,
                    availableSlots: openCourse.maxStudents - registeredCount,
                    startDate: openCourse.startDate,
                    endDate: openCourse.endDate,
                    status: openCourse.status,
                    statusRegistered: studentOpenCourse?.status || 'not_registered',
                    studentOpenCourseId: studentOpenCourse?.id || null,
                    schedules: schedules.map((s) => ({
                        id: s.id,
                        dayOfWeek: s.dayOfWeek,
                        startTime: s.startTime,
                        endTime: s.endTime,
                        room: s.room,
                    })),
                    scheduleText: scheduleText, // Lịch học dạng text
                };
            }),
        );
        return data;
    }

    async getScoreStudent(studentId) {
        const studentOpenCourses = await studentOpenCoursesModel.findAll({ where: { studentId } });
        const data = await Promise.all(
            studentOpenCourses.map(async (studentOpenCourse) => {
                // Lấy openCourse trước, sau đó lấy course
                const openCourse = await openCourseModel.findOne({ where: { id: studentOpenCourse.openCourseId } });
                if (!openCourse) {
                    return null;
                }
                const course = await courseModel.findOne({ where: { id: openCourse.courseId } });
                return {
                    ...studentOpenCourse.dataValues,
                    course,
                    openCourse,
                };
            }),
        );
        return data.filter((item) => item !== null);
    }

    /**
     * Cập nhật điểm cho sinh viên
     * @param {string} teacherId - ID giảng viên (để kiểm tra quyền)
     * @param {string} studentOpenCourseId - ID bản ghi studentOpenCourse
     * @param {object} scoreData - Dữ liệu điểm {attendanceScore, midtermScore, finalScore}
     * @returns {Promise<object>} - Bản ghi đã cập nhật
     */
    async updateStudentScore(teacherId, studentOpenCourseId, scoreData) {
        const { attendanceScore, midtermScore, finalScore } = scoreData;

        // Validate điểm trong khoảng 0-10
        const validateScore = (score, name) => {
            if (score !== null && score !== undefined) {
                if (typeof score !== 'number' || score < 0 || score > 10) {
                    throw new BadRequestError(`${name} phải là số từ 0 đến 10`);
                }
            }
        };

        validateScore(attendanceScore, 'Điểm chuyên cần');
        validateScore(midtermScore, 'Điểm giữa kỳ');
        validateScore(finalScore, 'Điểm cuối kỳ');

        // Tìm bản ghi studentOpenCourse
        const studentOpenCourse = await studentOpenCoursesModel.findByPk(studentOpenCourseId);
        if (!studentOpenCourse) {
            throw new NotFoundError('Không tìm thấy bản ghi đăng ký học phần');
        }

        // Tìm openCourse để lấy teacherId
        const openCourse = await openCourseModel.findByPk(studentOpenCourse.openCourseId);
        if (!openCourse) {
            throw new NotFoundError('Không tìm thấy học phần mở');
        }

        // Kiểm tra giảng viên có phải là người dạy môn này không
        if (openCourse.teacherId !== teacherId) {
            throw new ForbiddenError('Bạn không có quyền cập nhật điểm cho môn học này');
        }

        // Chuẩn bị dữ liệu cập nhật
        const updateData = {};

        if (attendanceScore !== undefined && attendanceScore !== null) {
            updateData.attendanceScore = attendanceScore;
        }
        if (midtermScore !== undefined && midtermScore !== null) {
            updateData.midtermScore = midtermScore;
        }
        if (finalScore !== undefined && finalScore !== null) {
            updateData.finalScore = finalScore;
        }

        // Lấy điểm hiện tại để tính totalScore
        const currentAttendance = updateData.attendanceScore ?? studentOpenCourse.attendanceScore ?? 0;
        const currentMidterm = updateData.midtermScore ?? studentOpenCourse.midtermScore ?? 0;
        const currentFinal = updateData.finalScore ?? studentOpenCourse.finalScore ?? 0;

        // Tính điểm tổng kết theo công thức: 10% chuyên cần + 30% giữa kỳ + 60% cuối kỳ
        // Chỉ tính nếu có ít nhất 1 điểm
        if (currentAttendance > 0 || currentMidterm > 0 || currentFinal > 0) {
            updateData.totalScore = currentAttendance * 0.1 + currentMidterm * 0.3 + currentFinal * 0.6;
            updateData.totalScore = Math.round(updateData.totalScore * 100) / 100; // Làm tròn 2 chữ số
        }

        // Cập nhật điểm
        await studentOpenCourse.update(updateData);

        // Lấy thông tin đầy đủ để trả về
        const student = await userModel.findByPk(studentOpenCourse.studentId, {
            attributes: ['id', 'fullName', 'studentCode', 'email'],
        });

        const course = await courseModel.findByPk(openCourse.courseId, {
            attributes: ['id', 'courseCode', 'courseName', 'credit'],
        });

        return {
            id: studentOpenCourse.id,
            studentId: studentOpenCourse.studentId,
            studentName: student?.fullName,
            studentCode: student?.studentCode,
            openCourseId: studentOpenCourse.openCourseId,
            courseName: course?.courseName,
            courseCode: course?.courseCode,
            attendanceScore: studentOpenCourse.attendanceScore,
            midtermScore: studentOpenCourse.midtermScore,
            finalScore: studentOpenCourse.finalScore,
            totalScore: studentOpenCourse.totalScore,
            status: studentOpenCourse.status,
            updatedAt: studentOpenCourse.updatedAt,
        };
    }

    /**
     * Cập nhật điểm hàng loạt cho nhiều sinh viên
     * @param {string} teacherId - ID giảng viên
     * @param {string} openCourseId - ID học phần mở
     * @param {Array} studentsScores - Mảng [{studentId, attendanceScore, midtermScore, finalScore}]
     */
    async updateMultipleStudentScores(teacherId, openCourseId, studentsScores) {
        // Kiểm tra giảng viên có phải là người dạy môn này không
        const openCourse = await openCourseModel.findByPk(openCourseId);
        if (!openCourse) {
            throw new NotFoundError('Không tìm thấy học phần mở');
        }

        if (openCourse.teacherId !== teacherId) {
            throw new ForbiddenError('Bạn không có quyền cập nhật điểm cho môn học này');
        }

        const results = [];
        const errors = [];

        for (const studentScore of studentsScores) {
            try {
                // Tìm bản ghi studentOpenCourse
                const studentOpenCourse = await studentOpenCoursesModel.findOne({
                    where: {
                        studentId: studentScore.studentId,
                        openCourseId: openCourseId,
                    },
                });

                if (!studentOpenCourse) {
                    errors.push({
                        studentId: studentScore.studentId,
                        error: 'Không tìm thấy bản ghi đăng ký',
                    });
                    continue;
                }

                // Cập nhật điểm
                const updated = await this.updateStudentScore(teacherId, studentOpenCourse.id, {
                    attendanceScore: studentScore.attendanceScore,
                    midtermScore: studentScore.midtermScore,
                    finalScore: studentScore.finalScore,
                });

                results.push(updated);
            } catch (error) {
                errors.push({
                    studentId: studentScore.studentId,
                    error: error.message,
                });
            }
        }

        return {
            success: results,
            errors: errors,
            total: studentsScores.length,
            successCount: results.length,
            errorCount: errors.length,
        };
    }
}

module.exports = new StudentOpenCoursesService();
