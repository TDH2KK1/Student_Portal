const openCourseModel = require('../models/openCourse.model');
const courseModel = require('../models/courses.model');
const scheduleModel = require('../models/schedule.model');
const studentOpenCoursesModel = require('../models/studentOpenCourses.model');
const usersModel = require('../models/users.model');
const classModel = require('../models/class.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const XLSX = require('xlsx');

class TeacherService {
    async getCourseOfTeacher(teacherId) {
        const courses = await openCourseModel.findAll({ where: { teacherId }, order: [['createdAt', 'ASC']] });

        console.log(`📚 Found ${courses.length} openCourses for teacher ${teacherId}`);

        // Map schedule.dayOfWeek (VN string) -> number convention (0=Sun..6=Sat)
        const dayStringToNumber = {
            'Chủ nhật': 0,
            'Thứ 2': 1,
            'Thứ 3': 2,
            'Thứ 4': 3,
            'Thứ 5': 4,
            'Thứ 6': 5,
            'Thứ 7': 6,
        };

        const data = await Promise.all(
            courses.map(async (course) => {
                const courseData = await courseModel.findOne({ where: { id: course.courseId } });

                // Get schedules of this openCourse to derive dayOfWeek array for FE
                const schedules = await scheduleModel.findAll({
                    where: { openCourseId: course.id },
                    attributes: ['dayOfWeek', 'startDate', 'endDate'],
                    order: [
                        ['dayOfWeek', 'ASC'],
                        ['startTime', 'ASC'],
                    ],
                });

                const dayOfWeek = Array.from(
                    new Set(schedules.map((s) => dayStringToNumber[s.dayOfWeek]).filter((v) => v !== undefined)),
                ).sort((a, b) => a - b);

                // Prefer schedule date range if present, fallback to openCourse start/end
                const startDateSchedule = schedules.length > 0 ? schedules[0].startDate : course.startDate;
                const endDateSchedule = schedules.length > 0 ? schedules[0].endDate : course.endDate;

                const result = {
                    ...course.dataValues,
                    startDateSchedule,
                    endDateSchedule,
                    dayOfWeek,
                    courseName: courseData?.courseName || 'N/A',
                    courseCode: courseData?.courseCode || 'N/A',
                };

                console.log(`  - OpenCourse ID: ${result.id}, Course: ${result.courseName} (${result.courseCode})`);

                return result;
            }),
        );
        return data;
    }

    async getScheduleOfTeacher(teacherId) {
        const schedules = await scheduleModel.findAll({
            where: { teacherId },
            include: [
                {
                    model: openCourseModel,
                    as: 'openCourse',
                    include: [
                        {
                            model: courseModel,
                            as: 'course',
                            attributes: ['id', 'courseCode', 'courseName'],
                        },
                    ],
                },
            ],
            order: [
                ['dayOfWeek', 'ASC'],
                ['startTime', 'ASC'],
            ],
        });

        // Format và group theo ngày trong tuần
        const groupedSchedules = {
            'Thứ 2': [],
            'Thứ 3': [],
            'Thứ 4': [],
            'Thứ 5': [],
            'Thứ 6': [],
            'Thứ 7': [],
            'Chủ nhật': [],
        };

        schedules.forEach((schedule) => {
            const formattedSchedule = {
                id: schedule.id,
                time: `${schedule.startTime.substring(0, 5)} - ${schedule.endTime.substring(0, 5)}`,
                course: schedule.openCourse?.course?.courseName || 'N/A',
                courseCode: schedule.openCourse?.course?.courseCode || 'N/A',
                room: schedule.room,
                openCourseId: schedule.openCourseId,
                maxStudents: schedule.openCourse?.maxStudents || 0,
                status: schedule.status,
                startDate: schedule.startDate,
                endDate: schedule.endDate,
            };

            if (groupedSchedules[schedule.dayOfWeek]) {
                groupedSchedules[schedule.dayOfWeek].push(formattedSchedule);
            }
        });

        return groupedSchedules;
    }

    async getStudentsOfTeacher(teacherId) {
        // Lấy tất cả open courses của giảng viên
        const openCourses = await openCourseModel.findAll({
            where: { teacherId },
            include: [
                {
                    model: courseModel,
                    as: 'course',
                    attributes: ['id', 'courseCode', 'courseName'],
                },
            ],
        });

        // Lấy tất cả sinh viên đăng ký các open courses này
        const openCourseIds = openCourses.map((oc) => oc.id);

        const studentCourses = await studentOpenCoursesModel.findAll({
            where: { openCourseId: openCourseIds },
            include: [
                {
                    model: usersModel,
                    as: 'student',
                    attributes: ['id', 'fullName', 'email', 'phone', 'studentCode'],
                    include: [
                        {
                            model: classModel,
                            as: 'class',
                            attributes: ['className'],
                        },
                    ],
                },
                {
                    model: openCourseModel,
                    as: 'openCourse',
                    include: [
                        {
                            model: courseModel,
                            as: 'course',
                            attributes: ['courseName', 'courseCode'],
                        },
                    ],
                },
            ],
        });

        // Format data
        const students = studentCourses.map((sc) => ({
            id: sc.student?.id,
            studentCode: sc.student?.studentCode,
            fullName: sc.student?.fullName,
            email: sc.student?.email,
            phone: sc.student?.phone,
            className: sc.student?.class?.className || 'N/A',
            courseName: sc.openCourse?.course?.courseName || 'N/A',
            courseCode: sc.openCourse?.course?.courseCode || 'N/A',
            openCourseId: sc.openCourseId,
            // Điểm (nếu có)
            attendanceScore: sc.attendanceScore || 0,
            midtermScore: sc.midtermScore || 0,
            finalScore: sc.finalScore || 0,
            totalScore: sc.totalScore || 0,
            status: sc.status || 'active',
        }));

        return students;
    }

    async getGradesByCourse(teacherId, openCourseId) {
        // Kiểm tra giảng viên có dạy học phần này không
        const openCourse = await openCourseModel.findOne({
            where: { id: openCourseId, teacherId },
            include: [
                {
                    model: courseModel,
                    as: 'course',
                    attributes: ['id', 'courseCode', 'courseName'],
                },
            ],
        });

        if (!openCourse) {
            throw new NotFoundError('Bạn không có quyền truy cập học phần này hoặc học phần không tồn tại');
        }

        // Lấy tất cả sinh viên đăng ký học phần này
        const studentCourses = await studentOpenCoursesModel.findAll({
            where: { openCourseId },
            include: [
                {
                    model: usersModel,
                    as: 'student',
                    attributes: ['id', 'fullName', 'studentCode', 'email'],
                },
            ],
            order: [['createdAt', 'ASC']],
        });

        console.log(`📊 Found ${studentCourses.length} students for openCourse ${openCourseId}`);

        // Format data
        const grades = studentCourses.map((sc, index) => ({
            id: sc.id,
            studentId: sc.studentId,
            studentCode: sc.student?.studentCode || 'N/A',
            fullName: sc.student?.fullName || 'N/A',
            email: sc.student?.email || '',
            attendanceScore: sc.attendanceScore || 0,
            midtermScore: sc.midtermScore || 0,
            finalScore: sc.finalScore || 0,
            totalScore: sc.totalScore || 0,
            status: sc.status,
        }));

        return grades;
    }

    async updateGrade(teacherId, studentCourseId, gradeData) {
        // Lấy studentOpenCourse
        const studentCourse = await studentOpenCoursesModel.findByPk(studentCourseId, {
            include: [
                {
                    model: openCourseModel,
                    as: 'openCourse',
                },
            ],
        });

        if (!studentCourse) {
            throw new NotFoundError('Không tìm thấy bản ghi điểm');
        }

        // Kiểm tra giảng viên có dạy học phần này không
        if (studentCourse.openCourse.teacherId !== teacherId) {
            throw new BadRequestError('Bạn không có quyền cập nhật điểm này');
        }

        // Tính điểm tổng kết
        const { attendanceScore, midtermScore, finalScore } = gradeData;
        const a = typeof attendanceScore === 'number' ? attendanceScore : 0;
        const m = typeof midtermScore === 'number' ? midtermScore : 0;
        const f = typeof finalScore === 'number' ? finalScore : 0;
        const totalScore = Math.round((a * 0.1 + m * 0.3 + f * 0.6) * 100) / 100;

        // Cập nhật điểm
        await studentCourse.update({
            attendanceScore: attendanceScore || null,
            midtermScore: midtermScore || null,
            finalScore: finalScore || null,
            totalScore: totalScore,
            score: totalScore,
        });

        return studentCourse;
    }

    async bulkUpdateGrades(teacherId, openCourseId, gradesData) {
        const openCourse = await openCourseModel.findOne({ where: { id: openCourseId, teacherId } });
        if (!openCourse) {
            throw new NotFoundError('Bạn không có quyền cập nhật điểm học phần này');
        }

        const results = [];
        const errors = [];

        for (const item of gradesData) {
            try {
                let studentCourse = null;

                // Tìm theo studentCourseId nếu có (độ bền cao nhất)
                if (item.studentCourseId) {
                    studentCourse = await studentOpenCoursesModel.findByPk(item.studentCourseId);
                }

                // Fallback: tìm theo studentId + openCourseId
                if (!studentCourse && item.studentId) {
                    studentCourse = await studentOpenCoursesModel.findOne({
                        where: { studentId: item.studentId, openCourseId },
                    });
                }

                if (!studentCourse) {
                    errors.push({
                        studentId: item.studentId || null,
                        studentCourseId: item.studentCourseId || null,
                        error: 'Không tìm thấy bản ghi đăng ký học phần',
                    });
                    continue;
                }

                // Xác thực giảng viên có quyền với học phần của bản ghi
                const scOpenCourse = await openCourseModel.findByPk(studentCourse.openCourseId);
                if (!scOpenCourse || scOpenCourse.teacherId !== teacherId) {
                    errors.push({
                        studentId: item.studentId || null,
                        studentCourseId: item.studentCourseId || null,
                        error: 'Bạn không có quyền cập nhật điểm cho bản ghi này',
                    });
                    continue;
                }

                // Chuẩn hóa điểm
                const toNum = (v) => (v === null || v === undefined || v === '' ? undefined : parseFloat(v));
                const attendance = toNum(item.attendanceScore);
                const midterm = toNum(item.midtermScore);
                const final = toNum(item.finalScore);

                const a =
                    attendance !== undefined && !isNaN(attendance) ? attendance : studentCourse.attendanceScore || 0;
                const m = midterm !== undefined && !isNaN(midterm) ? midterm : studentCourse.midtermScore || 0;
                const f = final !== undefined && !isNaN(final) ? final : studentCourse.finalScore || 0;

                const total = Math.round((a * 0.1 + m * 0.3 + f * 0.6) * 100) / 100;

                await studentCourse.update({
                    attendanceScore: attendance !== undefined ? attendance : studentCourse.attendanceScore ?? 0,
                    midtermScore: midterm !== undefined ? midterm : studentCourse.midtermScore ?? 0,
                    finalScore: final !== undefined ? final : studentCourse.finalScore ?? 0,
                    totalScore: total,
                    score: total,
                });

                results.push({ id: studentCourse.id, studentId: studentCourse.studentId, totalScore: total });
            } catch (err) {
                errors.push({
                    studentId: item.studentId || null,
                    studentCourseId: item.studentCourseId || null,
                    error: err.message,
                });
            }
        }

        return {
            successCount: results.length,
            errorCount: errors.length,
            total: gradesData.length,
            success: results,
            errors,
        };
    }

    async exportGradesToExcel(teacherId, openCourseId) {
        // Lấy dữ liệu điểm
        const grades = await this.getGradesByCourse(teacherId, openCourseId);

        // Lấy thông tin course
        const openCourse = await openCourseModel.findOne({
            where: { id: openCourseId },
            include: [
                {
                    model: courseModel,
                    as: 'course',
                    attributes: ['courseCode', 'courseName'],
                },
            ],
        });

        // Format dữ liệu cho Excel
        const excelData = grades.map((grade, index) => ({
            STT: index + 1,
            'Mã sinh viên': grade.studentCode,
            'Họ và tên': grade.fullName,
            Email: grade.email,
            'Điểm chuyên cần (10%)': grade.attendanceScore || 0,
            'Điểm giữa kỳ (30%)': grade.midtermScore || 0,
            'Điểm cuối kỳ (60%)': grade.finalScore || 0,
            'Điểm tổng kết': grade.totalScore || 0,
            'Trạng thái': grade.totalScore >= 5 ? 'Đạt' : 'Không đạt',
        }));

        // Tạo workbook
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(excelData);

        // Định dạng cột
        ws['!cols'] = [
            { wch: 5 }, // STT
            { wch: 15 }, // Mã SV
            { wch: 25 }, // Họ tên
            { wch: 30 }, // Email
            { wch: 20 }, // Chuyên cần
            { wch: 20 }, // Giữa kỳ
            { wch: 20 }, // Cuối kỳ
            { wch: 15 }, // Tổng kết
            { wch: 15 }, // Trạng thái
        ];

        // Thêm worksheet vào workbook
        XLSX.utils.book_append_sheet(wb, ws, 'Danh sách điểm');

        // Tạo buffer
        const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

        const fileName = `Bang_diem_${openCourse.course?.courseCode || 'course'}_${Date.now()}.xlsx`;

        return {
            buffer,
            fileName,
            mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        };
    }
}

module.exports = new TeacherService();