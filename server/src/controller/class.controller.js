const ClassService = require('../services/class.service');
const { Created, OK } = require('../core/success.response');

class ClassController {
    async createClass(req, res) {
        const { classCode, className, facultyId, teacherId } = req.body;
        const classData = await ClassService.createClass(classCode, className, facultyId, teacherId);
        new Created({
            message: 'Tạo lớp thành công',
            metadata: classData,
        }).send(res);
    }
    async getClasses(req, res) {
        const classes = await ClassService.getClasses();
        new OK({
            message: 'Lấy danh sách lớp thành công',
            metadata: classes,
        }).send(res);
    }
}

module.exports = new ClassController();
