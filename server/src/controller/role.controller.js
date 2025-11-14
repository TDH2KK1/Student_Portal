const RoleService = require('../services/role.service');
const { Created, OK } = require('../core/success.response');

class RoleController {
    async createRole(req, res) {
        const { name } = req.body;
        const role = await RoleService.createRole(name);
        new Created({
            message: 'Tạo role thành công',
            metadata: role,
        }).send(res);
    }

    async getAllRoles(req, res) {
        const roles = await RoleService.getAllRoles();
        new OK({
            message: 'Lấy danh sách role thành công',
            metadata: roles,
        }).send(res);
    }
}

module.exports = new RoleController();
