const TeacherService = require('../services/teacher.service');
const StudentOpenCoursesService = require('../services/studentOpenCourses.service');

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

    async getGradesByCourse(req, res) {
        const { id } = req.user;
        const { openCourseId } = req.params;

        const grades = await TeacherService.getGradesByCourse(id, openCourseId);
        new OK({ message: 'Lấy danh sách điểm thành công', metadata: grades }).send(res);
    }

    async bulkUpdateGrades(req, res) {
        const { id } = req.user;
        const { openCourseId } = req.params;
        const { students } = req.body;

        const result = await TeacherService.bulkUpdateGrades(id, openCourseId, students);
        new OK({ message: 'Cập nhật điểm thành công', metadata: result }).send(res);
    }

    async exportGrades(req, res) {
        const { id } = req.user;
        const { openCourseId } = req.params;

        const { buffer, fileName, mimeType } = await TeacherService.exportGradesToExcel(id, openCourseId);

        res.setHeader('Content-Type', mimeType);
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
        res.send(buffer);
    }

    async updateStudentGrade(req, res) {
        const { id } = req.user;
        const { studentOpenCourseId } = req.params;
        const gradeData = req.body;

        const updated = await StudentOpenCoursesService.updateStudentScore(id, studentOpenCourseId, gradeData);
        new OK({ message: 'Cập nhật điểm sinh viên thành công', metadata: updated }).send(res);
    }
}

module.exports = new TeacherController();
