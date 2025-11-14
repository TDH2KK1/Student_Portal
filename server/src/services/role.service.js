const RoleModel = require('../models/role.model');

class RoleService {
    async createRole(name) {
        const role = await RoleModel.create({ name });
        return role;
    }

    async getAllRoles() {
        const roles = await RoleModel.findAll();
        return roles;
    }
}

module.exports = new RoleService();
