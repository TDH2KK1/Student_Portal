const courseModel = require('../models/courses.model');
const departmentModel = require('../models/departments.model');
const majorModel = require('../models/majors.model');

class CoursesService {
    async createCourse(courseCode, courseName, description, departmentId, majorId, credit, semester) {
        const course = await courseModel.create({
            courseCode,
            courseName,
            description,
            departmentId,
            majorId,
            credit,
            semester,
        });
        return course;
    }

    async getCourses() {
        const courses = await courseModel.findAll({ raw: true });

        const filteredCourses = await Promise.all(
            courses.map(async (course) => {
                const department = await departmentModel.findOne({
                    where: { id: course.departmentId },
                    attributes: ['departmentName'],
                    raw: true,
                });

                const major = await majorModel.findOne({
                    where: { id: course.majorId },
                    attributes: ['majorName'],
                    raw: true,
                });

                return {
                    ...course,
                    departmentName: department?.departmentName || null,
                    majorName: major?.majorName || null,
                };
            }),
        );

        return filteredCourses;
    }

    async updateCourse(id, courseCode, courseName, description, departmentId, majorId, credit, semester) {
        const course = await courseModel.update(
            {
                courseCode,
                courseName,
                description,
                departmentId,
                majorId,
                credit,
                semester,
            },
            { where: { id } },
        );
        return course;
    }

    async deleteCourse(id) {
        const course = await courseModel.destroy({ where: { id } });
        return course;
    }
}

module.exports = new CoursesService();
