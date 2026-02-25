const courseModel = require('../models/courses.model');
const departmentModel = require('../models/departments.model');
const majorModel = require('../models/majors.model');
const ValidationService = require('./validation.service');
const { BadRequestError } = require('../core/error.response');
const { Op } = require('sequelize');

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

    async getCourses({ page = 1, limit = 10, search = '' } = {}) {
        const offset = (page - 1) * limit;

        // Build where clause for search
        const whereClause = search
            ? {
                  [Op.or]: [{ courseCode: { [Op.like]: `%${search}%` } }, { courseName: { [Op.like]: `%${search}%` } }],
              }
            : {};

        // Get total count for pagination
        const total = await courseModel.count({ where: whereClause });

        const courses = await courseModel.findAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'ASC']],
            raw: true,
        });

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

                // Kiểm tra quan hệ
                const relations = await ValidationService.checkCourseRelations(course.id);

                return {
                    ...course,
                    departmentName: department?.departmentName || null,
                    majorName: major?.majorName || null,
                    canDelete: relations.canDelete,
                    relations: relations.relations,
                };
            }),
        );

        return {
            data: filteredCourses,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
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
        // Kiểm tra ràng buộc dữ liệu trước khi xóa
        const validation = await ValidationService.checkCourseRelations(id);
        if (!validation.canDelete) {
            throw new BadRequestError(validation.message);
        }

        const course = await courseModel.destroy({ where: { id } });
        return course;
    }

    async checkCourseRelations(id) {
        return ValidationService.checkCourseRelations(id);
    }

    async findByName(courseName) { 
        return courseModel.findOne({ 
            where: { courseName }, 
            raw: true, 
        }); 
    }

    async findByCode(courseCode) {
        return courseModel.findOne({
            where: {courseCode},
            raw: true,
        })
    }
}

module.exports = new CoursesService();
