const openCourseModel = require('../models/openCourse.model');

const userModel = require('../models/users.model');
const courseModel = require('../models/courses.model');
const majorModel = require('../models/majors.model');
const departmentModel = require('../models/departments.model');

class OpenCourseService {
    async createOpenCourse(courseId, teacherId, semester, maxStudents, startDate, endDate, departmentId, majorId) {
        const openCourse = await openCourseModel.create({
            courseId,
            teacherId,
            semester,
            maxStudents,
            startDate,
            endDate,
            departmentId,
            majorId,
        });
        return openCourse;
    }

    async getOpenCourses() {
        const openCourses = await openCourseModel.findAll({
            order: [['createdAt', 'ASC']],
        });
        const data = await Promise.all(
            openCourses.map(async (openCourse) => {
                const course = await courseModel.findOne({ where: { id: openCourse.dataValues.courseId } });
                const teacher = await userModel.findOne({ where: { id: openCourse.dataValues.teacherId } });

                const major = await majorModel.findOne({ where: { id: course.majorId } });
                const department = await departmentModel.findOne({ where: { id: course.departmentId } });
                return {
                    ...openCourse.dataValues,
                    courseName: course.courseName,
                    teacherName: teacher.dataValues.fullName,
                    majorName: major.majorName,
                    departmentName: department.departmentName,
                };
            }),
        );

        return data;
    }

    async updateOpenCourse(id, courseId, teacherId, semester, maxStudents, startDate, endDate, departmentId, majorId) {
        const openCourse = await openCourseModel.update(
            {
                courseId,
                teacherId,
                semester,
                maxStudents,
                startDate,
                endDate,
                departmentId,
                majorId,
            },
            { where: { id } },
        );
        return openCourse;
    }

    async deleteOpenCourse(id) {
        const openCourse = await openCourseModel.destroy({ where: { id } });
        return openCourse;
    }

    async findByID(courseId) {
        return await openCourseModel.findOne({
            where: { courseId },
            raw: true,
        });
    }

    async findByCourseTeacherSemester(courseId, teacherId, semester) {
        return await openCourseModel.findOne({
            where: { courseId, teacherId, semester },
            raw: true,
        });
    }
}

module.exports = new OpenCourseService();
