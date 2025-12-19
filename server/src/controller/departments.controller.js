const DepartmentService = require('../services/departments.service');
const { Created, OK } = require('../core/success.response');

class DepartmentsController {
    async createDepartment(req, res) {
        const { departmentCode, departmentName, description } = req.body;
        const department = await DepartmentService.createDepartment(departmentCode, departmentName, description);
        new Created({
            message: 'Tạo khoa thành công',
            metadata: department,
        }).send(res);
    }
    async getDepartments(req, res) {
        const { page = 1, limit = 10, search = '' } = req.query;
        const result = await DepartmentService.getDepartments({ page, limit, search });
        new OK({
            message: 'Lấy danh sách khoa thành công',
            metadata: result.data,
            pagination: result.pagination,
        }).send(res);
    }
    async updateDepartment(req, res) {
        const { id } = req.params;
        const { departmentName, description } = req.body;
        const department = await DepartmentService.updateDepartment(id, departmentName, description);
        new OK({
            message: 'Cập nhật khoa thành công',
            metadata: department,
        }).send(res);
    }
    async deleteDepartment(req, res) {
        const { id } = req.params;
        const department = await DepartmentService.deleteDepartment(id);
        new OK({
            message: 'Xóa khoa thành công',
            metadata: department,
        }).send(res);
    }
}

module.exports = new DepartmentsController();
