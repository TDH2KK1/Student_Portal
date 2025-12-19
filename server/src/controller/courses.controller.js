const CoursesService = require('../services/courses.service');
const { Created, OK } = require('../core/success.response');

class CoursesController {
    async createCourse(req, res) {
        const { courseCode, courseName, description, departmentId, majorId, credit, semester } = req.body;
        const course = await CoursesService.createCourse(
            courseCode,
            courseName,
            description,
            departmentId,
            majorId,
            credit,
            semester,
        );
        new Created({
            message: 'Tạo khóa học thành công',
            metadata: course,
        }).send(res);
    }

    async getCourses(req, res) {
        const { page = 1, limit = 10, search = '' } = req.query;
        const result = await CoursesService.getCourses({ page, limit, search });
        new OK({
            message: 'Lấy danh sách khóa học thành công',
            metadata: result.data,
            pagination: result.pagination,
        }).send(res);
    }

    async updateCourse(req, res) {
        const { id } = req.params;
        const { courseCode, courseName, description, departmentId, majorId, credit, semester } = req.body;
        const course = await CoursesService.updateCourse(
            id,
            courseCode,
            courseName,
            description,
            departmentId,
            majorId,
            credit,
            semester,
        );
        new OK({
            message: 'Cập nhật khóa học thành công',
            metadata: course,
        }).send(res);
    }

    async deleteCourse(req, res) {
        const { id } = req.params;
        const course = await CoursesService.deleteCourse(id);
        new OK({
            message: 'Xóa khóa học thành công',
            metadata: course,
        }).send(res);
    }
}

module.exports = new CoursesController();
