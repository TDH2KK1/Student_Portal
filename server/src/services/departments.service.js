const departmentModel = require('../models/departments.model');

class DepartmentService {
    async createDepartment(departmentCode, departmentName, description) {
        const department = await departmentModel.create({
            departmentCode,
            departmentName,
            description,
        });
        return department;
    }

    async getDepartments() {
        const departments = await departmentModel.findAll();
        return departments;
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
        await department.destroy();
        return department;
    }
}

module.exports = new DepartmentService();
