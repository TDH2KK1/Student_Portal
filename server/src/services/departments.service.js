const departmentModel = require('../models/departments.model');
const ValidationService = require('./validation.service');
const { BadRequestError } = require('../core/error.response');
const { Op } = require('sequelize');

class DepartmentService {
    async createDepartment(departmentCode, departmentName, description) {
        const department = await departmentModel.create({
            departmentCode,
            departmentName,
            description,
        });
        return department;
    }

    async getDepartments({ page = 1, limit = 10, search = '' } = {}) {
        const offset = (page - 1) * limit;

        // Build where clause for search
        const whereClause = search
            ? {
                  [Op.or]: [
                      { departmentCode: { [Op.like]: `%${search}%` } },
                      { departmentName: { [Op.like]: `%${search}%` } },
                  ],
              }
            : {};

        // Get total count for pagination
        const total = await departmentModel.count({ where: whereClause });

        // Get paginated data
        const departments = await departmentModel.findAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']],
        });

        // Thêm thông tin quan hệ cho từng khoa
        const departmentsWithRelations = await ValidationService.getDepartmentsWithRelations(departments);

        return {
            data: departmentsWithRelations,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async updateDepartment(id, departmentName, description) {
        const department = await departmentModel.findOne({ where: { id } });
        if (!department) {
            throw new BadRequestError('Khoa không tồn tại');
        }
        department.departmentName = departmentName;
        department.description = description;
        await department.save();
        return department;
    }

    async deleteDepartment(id) {
        const department = await departmentModel.findOne({ where: { id } });
        if (!department) {
            throw new BadRequestError('Khoa không tồn tại');
        }

        // Kiểm tra ràng buộc dữ liệu trước khi xóa
        const validation = await ValidationService.checkDepartmentRelations(id);
        if (!validation.canDelete) {
            throw new BadRequestError(validation.message);
        }

        await department.destroy();
        return department;
    }

    async checkDepartmentRelations(id) {
        return ValidationService.checkDepartmentRelations(id);
    }
}

module.exports = new DepartmentService();
