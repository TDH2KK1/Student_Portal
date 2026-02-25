const classModel = require('../models/class.model');
const userModel = require('../models/users.model');
const departmentModel = require('../models/departments.model');
const modelRole = require('../models/role.model');
const ValidationService = require('./validation.service');
const { BadRequestError } = require('../core/error.response');
const { Op } = require('sequelize');

class ClassService {
    async createClass(classCode, className, facultyId, teacherId) {
        const classData = await classModel.create({
            classCode,
            className,
            facultyId,
            teacherId,
        });
        return classData;
    }

    async getClasses({ page = 1, limit = 10, search = '' } = {}) {
        const offset = (page - 1) * limit;

        // Build where clause for search
        const whereClause = search
            ? {
                  [Op.or]: [{ classCode: { [Op.like]: `%${search}%` } }, { className: { [Op.like]: `%${search}%` } }],
              }
            : {};

        // Get total count for pagination
        const total = await classModel.count({ where: whereClause });

        const idTeacher = await modelRole.findOne({ where: { name: 'teacher' } });
        const classes = await classModel.findAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'ASC']],
        });
        const teachers = await userModel.findAll({ where: { roleId: idTeacher.id } });
        const departments = await departmentModel.findAll();

        // Dùng Promise.all vì bên trong map có async
        const classesWithTeacherAndDepartment = await Promise.all(
            classes.map(async (classData) => {
                const teacher = teachers.find((t) => t.id === classData.teacherId);
                const department = departments.find((d) => d.id === classData.facultyId);
                const studentCount = await userModel.count({ where: { classId: classData.id } });

                // Kiểm tra quan hệ
                const relations = await ValidationService.checkClassRelations(classData.id);

                return {
                    ...classData.dataValues, // Lấy dataValues để tránh metadata của Sequelize
                    teacherName: teacher ? teacher.fullName : null,
                    departmentName: department ? department.departmentName : null,
                    studentCount,
                    canDelete: relations.canDelete,
                    relations: relations.relations,
                };
            }),
        );

        return {
            data: classesWithTeacherAndDepartment,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async updateClass(id, classCode, className, facultyId, teacherId) {
        const classData = await classModel.update(
            {
                classCode,
                className,
                facultyId,
                teacherId,
            },
            { where: { id } },
        );
        return classData;
    }

    async deleteClass(id) {
        // Kiểm tra ràng buộc dữ liệu trước khi xóa
        const validation = await ValidationService.checkClassRelations(id);
        if (!validation.canDelete) {
            throw new BadRequestError(validation.message);
        }

        const classData = await classModel.destroy({ where: { id } });
        return classData;
    }

    async checkClassRelations(id) {
        return ValidationService.checkClassRelations(id);
    }

    async findByName(className) { 
        return classModel.findOne({ 
            where: { className }, 
            raw: true, 
        }); 
    }

    async findByTeacherID(teacherId) { 
        return classModel.findOne({ 
            where: { teacherId }, 
            raw: true, 
        }); 
    }

    async findByClassID(classCode) { 
        return classModel.findOne({ 
            where: { classCode }, 
            raw: true, 
        }); 
    }
}

module.exports = new ClassService();
