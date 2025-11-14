const openCourseModel = require('../models/openCourse.model');
const courseModel = require('../models/courses.model');
const scheduleModel = require('../models/schedule.model');
const studentOpenCoursesModel = require('../models/studentOpenCourses.model');
const usersModel = require('../models/users.model');
const classModel = require('../models/class.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');

class TeacherService {
    async getCourseOfTeacher(teacherId) {
        const courses = await openCourseModel.findAll({ where: { teacherId } });

        console.log(`📚 Found ${courses.length} openCourses for teacher ${teacherId}`);

        const data = await Promise.all(
            courses.map(async (course) => {
                const courseData = await courseModel.findOne({ where: { id: course.courseId } });
                const result = {
                    ...course.dataValues,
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
        const totalScore =
            ((attendanceScore || 0) / 10) * 10 + ((midtermScore || 0) / 10) * 30 + ((finalScore || 0) / 10) * 60;

        // Cập nhật điểm
        await studentCourse.update({
            attendanceScore: attendanceScore || null,
            midtermScore: midtermScore || null,
            finalScore: finalScore || null,
            totalScore: totalScore || null,
        });

        return studentCourse;
    }

    async bulkUpdateGrades(teacherId, openCourseId, gradesData) {
        // Kiểm tra giảng viên có dạy học phần này không
        const openCourse = await openCourseModel.findOne({
            where: { id: openCourseId, teacherId },
        });

        if (!openCourse) {
            throw new NotFoundError('Bạn không có quyền cập nhật điểm học phần này');
        }

        const updatedGrades = [];
        const errors = [];

        for (const gradeData of gradesData) {
            try {
                const studentCourse = await studentOpenCoursesModel.findByPk(gradeData.id);

                if (!studentCourse || studentCourse.openCourseId !== openCourseId) {
                    errors.push({
                        id: gradeData.id,
                        error: 'Không tìm thấy bản ghi điểm',
                    });
                    continue;
                }

                // Tính điểm tổng kết
                const { attendanceScore, midtermScore, finalScore } = gradeData;
                const totalScore =
                    ((attendanceScore || 0) / 10) * 10 +
                    ((midtermScore || 0) / 10) * 30 +
                    ((finalScore || 0) / 10) * 60;

                // Cập nhật điểm
                await studentCourse.update({
                    attendanceScore: attendanceScore || null,
                    midtermScore: midtermScore || null,
                    finalScore: finalScore || null,
                    totalScore: totalScore || null,
                });

                updatedGrades.push(studentCourse);
            } catch (error) {
                errors.push({
                    id: gradeData.id,
                    error: error.message,
                });
            }
        }

        return {
            success: updatedGrades.length,
            failed: errors.length,
            updatedGrades,
            errors,
        };
    }
}

module.exports = new TeacherService();
