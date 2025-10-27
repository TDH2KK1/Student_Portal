const StudentOpenCoursesService = require('../services/studentOpenCourses.service');
const { Created, OK } = require('../core/success.response');

class StudentOpenCoursesController {
    async createStudentOpenCourse(req, res) {
        const { id } = req.user;

        const data = req.body;
        const studentOpenCourse = await StudentOpenCoursesService.createStudentOpenCourse(id, data);
        new Created({
            message: 'Tạo học phần mở thành công',
            metadata: studentOpenCourse,
        }).send(res);
    }

    async getStudentOpenCourses(req, res) {
        const { id } = req.user;

        const studentOpenCourses = await StudentOpenCoursesService.getStudentOpenCourses(id);
        new OK({ message: 'success', metadata: studentOpenCourses }).send(res);
    }

    async getScoreStudent(req, res) {
        const { id } = req.user;
        const scoreStudent = await StudentOpenCoursesService.getScoreStudent(id);
        new OK({ message: 'success', metadata: scoreStudent }).send(res);
    }
}

module.exports = new StudentOpenCoursesController();
