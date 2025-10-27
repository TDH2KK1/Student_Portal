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
        const departments = await DepartmentService.getDepartments();
        new OK({
            message: 'Lấy danh sách khoa thành công',
            metadata: departments,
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
