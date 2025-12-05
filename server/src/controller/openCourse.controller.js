const OpenCourseService = require('../services/openCourse.service');
const { Created, OK } = require('../core/success.response');

class OpenCourseController {
    async createOpenCourse(req, res) {
        const { courseId, teacherId, semester, maxStudents, startDate, endDate, departmentId, majorId } = req.body;
        const openCourse = await OpenCourseService.createOpenCourse(
            courseId,
            teacherId,
            semester,
            maxStudents,
            startDate,
            endDate,
            departmentId,
            majorId,
        );
        new Created({
            message: 'Tạo môn học mở thành công',
            metadata: openCourse,
        }).send(res);
    }
    async getOpenCourses(req, res) {
        const openCourses = await OpenCourseService.getOpenCourses();
        new OK({
            message: 'Lấy danh sách môn học mở thành công',
            metadata: openCourses,
        }).send(res);
    }

    async updateOpenCourse(req, res) {
        const { id } = req.params;
        const { courseId, teacherId, semester, maxStudents, startDate, endDate, departmentId, majorId } = req.body;
        const openCourse = await OpenCourseService.updateOpenCourse(
            id,
            courseId,
            teacherId,
            semester,
            maxStudents,
            startDate,
            endDate,
            departmentId,
            majorId,
        );
        new OK({
            message: 'Cập nhật môn học mở thành công',
            metadata: openCourse,
        }).send(res);
    }

    async deleteOpenCourse(req, res) {
        const { id } = req.params;
        const openCourse = await OpenCourseService.deleteOpenCourse(id);
        new OK({
            message: 'Xóa môn học mở thành công',
            metadata: openCourse,
        }).send(res);
    }
}

module.exports = new OpenCourseController();
