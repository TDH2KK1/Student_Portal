const majorModel = require('../models/majors.model');
const modelDepartment = require('../models/departments.model');
const ValidationService = require('./validation.service');
const { BadRequestError } = require('../core/error.response');
const { Op } = require('sequelize');

class MajorsService {
    async createMajor(majorCode, majorName, description, departmentId) {
        const major = await majorModel.create({
            majorCode,
            majorName,
            description,
            departmentId,
        });
        return major;
    }

    async getMajors({ page = 1, limit = 10, search = '' } = {}) {
        const offset = (page - 1) * limit;

        // Build where clause for search
        const whereClause = search
            ? {
                  [Op.or]: [{ majorCode: { [Op.like]: `%${search}%` } }, { majorName: { [Op.like]: `%${search}%` } }],
              }
            : {};

        // Get total count for pagination
        const total = await majorModel.count({ where: whereClause });

        // Get paginated data
        const majors = await majorModel.findAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'ASC']],
        });

        const departments = await modelDepartment.findAll();
        const majorsWithDept = majors.map((major) => ({
            ...major.dataValues,
            departmentName: departments.find((department) => department.id === major.departmentId)?.departmentName,
        }));

        // Thêm thông tin quan hệ cho từng ngành
        const majorsWithRelations = await ValidationService.getMajorsWithRelations(majorsWithDept);

        return {
            data: majorsWithRelations,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async updateMajor(id, majorName, description, departmentId) {
        const major = await majorModel.findOne({ where: { id } });
        if (!major) {
            throw new BadRequestError('Ngành học không tồn tại');
        }
        major.majorName = majorName;
        major.description = description;
        major.departmentId = departmentId;
        await major.save();
        return major;
    }

    async deleteMajor(id) {
        const major = await majorModel.findOne({ where: { id } });
        if (!major) {
            throw new BadRequestError('Ngành học không tồn tại');
        }

        // Kiểm tra ràng buộc dữ liệu trước khi xóa
        const validation = await ValidationService.checkMajorRelations(id);
        if (!validation.canDelete) {
            throw new BadRequestError(validation.message);
        }

        await major.destroy();
        return major;
    }

    async checkMajorRelations(id) {
        return ValidationService.checkMajorRelations(id);
    }

    async findByID(majorCode) {
        return majorModel.findOne({ 
            where: { majorCode },
            raw: true
        });
    }

    async findByName(majorName) {
        return majorModel.findOne({ 
            where: { majorName },
            raw: true
        });
    }
}

module.exports = new MajorsService();
