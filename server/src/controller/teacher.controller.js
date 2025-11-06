const TeacherService = require('../services/teacher.service');

const { OK } = require('../core/success.response');

class TeacherController {
    async getCourseOfTeacher(req, res) {
        const { id } = req.user;

        const courses = await TeacherService.getCourseOfTeacher(id);
        new OK({ message: 'success', metadata: courses }).send(res);
    }

    async getScheduleOfTeacher(req, res) {
        const { id } = req.user;

        const schedules = await TeacherService.getScheduleOfTeacher(id);
        new OK({ message: 'Lấy lịch giảng dạy thành công', metadata: schedules }).send(res);
    }

    async getStudentsOfTeacher(req, res) {
        const { id } = req.user;

        const students = await TeacherService.getStudentsOfTeacher(id);
        new OK({ message: 'Lấy danh sách sinh viên thành công', metadata: students }).send(res);
    }
}

module.exports = new TeacherController();
