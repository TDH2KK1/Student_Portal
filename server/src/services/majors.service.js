const majorModel = require('../models/majors.model');
const modelDepartment = require('../models/departments.model');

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

    async getMajors() {
        const majors = await majorModel.findAll();
        const departments = await modelDepartment.findAll();
        return majors.map((major) => ({
            ...major.dataValues,
            departmentName: departments.find((department) => department.id === major.departmentId)?.departmentName,
        }));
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
        await major.destroy();
        return major;
    }
}

module.exports = new MajorsService();
