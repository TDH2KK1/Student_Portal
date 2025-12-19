const MajorsService = require('../services/majors.service');
const { Created, OK } = require('../core/success.response');

class MajorsController {
    async createMajor(req, res) {
        const { majorCode, majorName, description, departmentId } = req.body;
        const major = await MajorsService.createMajor(majorCode, majorName, description, departmentId);
        new Created({
            message: 'Tạo ngành học thành công',
            metadata: major,
        }).send(res);
    }

    async getMajors(req, res) {
        const { page = 1, limit = 10, search = '' } = req.query;
        const result = await MajorsService.getMajors({ page, limit, search });
        new OK({
            message: 'Lấy danh sách ngành học thành công',
            metadata: result.data,
            pagination: result.pagination,
        }).send(res);
    }

    async updateMajor(req, res) {
        const { id } = req.params;
        const { majorName, description, departmentId } = req.body;
        const major = await MajorsService.updateMajor(id, majorName, description, departmentId);
        new OK({
            message: 'Cập nhật ngành học thành công',
            metadata: major,
        }).send(res);
    }

    async deleteMajor(req, res) {
        const { id } = req.params;
        const major = await MajorsService.deleteMajor(id);
        new OK({
            message: 'Xóa ngành học thành công',
            metadata: major,
        }).send(res);
    }
}

module.exports = new MajorsController();
