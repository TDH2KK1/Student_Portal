const studentOpenCoursesModel = require('../models/studentOpenCourses.model');
const openCourseModel = require('../models/openCourse.model');
const userModel = require('../models/users.model');
const courseModel = require('../models/courses.model');
const majorModel = require('../models/majors.model');
const departmentModel = require('../models/departments.model');

class StudentOpenCoursesService {
    async createStudentOpenCourse(studentId, data) {
        const createdList = [];

        for (const item of data) {
            const studentOpenCourse = await studentOpenCoursesModel.create({
                studentId,
                openCourseId: item.courseId,
                status: 'registered',
                score: null,
            });
            createdList.push(studentOpenCourse);
        }

        return createdList;
    }

    async getStudentOpenCourses(studentId) {
        const findUser = await userModel.findOne({ where: { id: studentId } });
        const openCourses = await openCourseModel.findAll({
            where: { departmentId: findUser.departmentId, majorId: findUser.majorId },
        });
        const data = await Promise.all(
            openCourses.map(async (openCourse) => {
                const studentOpenCourse = await studentOpenCoursesModel.findOne({
                    where: { studentId, openCourseId: openCourse.courseId },
                });
                const course = await courseModel.findOne({ where: { id: openCourse.courseId } });
                const teacher = await userModel.findOne({ where: { id: openCourse.teacherId } });

                return {
                    ...openCourse.dataValues,
                    courseName: course.courseName,
                    teacherName: teacher.fullName,
                    statusRegistered: studentOpenCourse?.status || 'active',
                };
            }),
        );
        return data;
    }

    async getScoreStudent(studentId) {
        const studentOpenCourses = await studentOpenCoursesModel.findAll({ where: { studentId } });
        const data = await Promise.all(
            studentOpenCourses.map(async (studentOpenCourse) => {
                const course = await courseModel.findOne({ where: { id: studentOpenCourse.openCourseId } });
                return {
                    ...studentOpenCourse.dataValues,
                    course,
                };
            }),
        );
        return data;
    }
}

module.exports = new StudentOpenCoursesService();
