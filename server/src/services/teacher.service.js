const openCourseModel = require('../models/openCourse.model');
const courseModel = require('../models/courses.model');
const scheduleModel = require('../models/schedule.model');
const studentOpenCoursesModel = require('../models/studentOpenCourses.model');
const usersModel = require('../models/users.model');
const classModel = require('../models/class.model');

class TeacherService {
    async getCourseOfTeacher(teacherId) {
        const courses = await openCourseModel.findAll({ where: { teacherId } });
        const data = await Promise.all(
            courses.map(async (course) => {
                const courseData = await courseModel.findOne({ where: { id: course.courseId } });
                return {
                    ...course.dataValues,
                    courseName: courseData.courseName,
                };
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
}

module.exports = new TeacherService();
