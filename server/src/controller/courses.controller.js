const CoursesService = require('../services/courses.service');
const { Created, OK } = require('../core/success.response');

class CoursesController {
    async createCourse(req, res) {
        const { courseCode, courseName, description, departmentId, majorId, credit, semester } = req.body;

        const c = Number(credit);
        const s = Number(semester);
        const existingCourseName = await CoursesService.findByName(courseName);
        const existingCourseID = await CoursesService.findByCode(courseCode);

        // Kiểm tra giá trị tín chỉ và học kỳ
        if (Number.isNaN(c) || c < 0 || c > 10) {
            throw new (require('../core/error.response').BadRequestError)('Số tín chỉ phải từ 0 đến 10');
        }
        if (Number.isNaN(s) || s < 1 || s > 3) {
            throw new (require('../core/error.response').BadRequestError)('Học kỳ phải từ 1 đến 3');
        }

        // Kiểm tra trùng mã môn học
        if (existingCourseID) {
            throw new (require('../core/error.response').BadRequestError)(
                'Mã môn học đã tồn tại, vui lòng nhập mã khác',
            );
        }

        // Kiểm tra trùng tên môn học
        if (existingCourseName) {
            throw new (require('../core/error.response').BadRequestError)(
                'Tên môn học đã tồn tại, vui lòng nhập tên khác',
            );
        }

        const course = await CoursesService.createCourse(
            courseCode,
            courseName,
            description,
            departmentId,
            majorId,
            c,
            s,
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
        const c = Number(credit);
        const s = Number(semester);
        if (Number.isNaN(c) || c < 0 || c > 10) {
            throw new (require('../core/error.response').BadRequestError)('Số tín chỉ phải từ 0 đến 10');
        }
        if (Number.isNaN(s) || s < 1 || s > 3) {
            throw new (require('../core/error.response').BadRequestError)('Học kỳ phải từ 1 đến 3');
        }

        // Kiểm tra trùng tên môn học (trừ chính nó)
        const existingCourse = await CoursesService.findByName(courseName);
        if (existingCourse && existingCourse.id !== id) {
            throw new (require('../core/error.response').BadRequestError)(
                'Tên môn học đã tồn tại, vui lòng nhập tên khác',
            );
        }

        const course = await CoursesService.updateCourse(
            id,
            courseCode,
            courseName,
            description,
            departmentId,
            majorId,
            c,
            s,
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
