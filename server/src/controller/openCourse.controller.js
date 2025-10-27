const OpenCourseService = require('../services/openCourse.service');
const { Created, OK } = require('../core/success.response');

class OpenCourseController {
    async createOpenCourse(req, res) {
        const { courseId, teacherId, semester, maxStudents, startDate, endDate, schedule, departmentId, majorId } =
            req.body;
        const openCourse = await OpenCourseService.createOpenCourse(
            courseId,
            teacherId,
            semester,
            maxStudents,
            startDate,
            endDate,
            schedule,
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
}

module.exports = new OpenCourseController();
