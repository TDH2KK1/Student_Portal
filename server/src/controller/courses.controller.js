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
        const courses = await CoursesService.getCourses();
        new OK({
            message: 'Lấy danh sách khóa học thành công',
            metadata: courses,
        }).send(res);
    }
}

module.exports = new CoursesController();
