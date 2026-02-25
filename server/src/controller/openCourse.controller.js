const OpenCourseService = require('../services/openCourse.service');
const { Created, OK } = require('../core/success.response');

class OpenCourseController {
    async createOpenCourse(req, res) {
        const { courseId, teacherId, semester, maxStudents, startDate, endDate, departmentId, majorId } = req.body;

        const maxSt = Number(maxStudents);
        if (Number.isNaN(maxSt) || maxSt < 1 || maxSt > 200) {
            throw new (require('../core/error.response').BadRequestError)('Số sinh viên tối đa phải từ 1 đến 200');
        }

        const stD = new Date(startDate);
        const enD = new Date(endDate);
        if (stD.getTime() === enD.getTime()) {
            throw new (require('../core/error.response').BadRequestError)(
                'Ngày bắt đầu và ngày kết thúc không được trùng nhau',
            );
        } else if (enD.getTime() < stD.getTime()) {
            // Ngày kết thúc phải sau ngày bắt đầu
            throw new (require('../core/error.response').BadRequestError)(
                'Ngày kết thúc không được trước ngày bắt đầu',
            );
        }

        // Kiểm tra trùng theo tổ hợp (courseId + teacherId + semester)
        const existingOpenCourse = await OpenCourseService.findByCourseTeacherSemester(
            courseId,
            teacherId,
            semester,
        );
        if (existingOpenCourse) {
            throw new (require('../core/error.response').BadRequestError)(
                'Môn học mở trùng giảng viên và học kỳ',
            );
        }

        const openCourse = await OpenCourseService.createOpenCourse(
            courseId,
            teacherId,
            semester,
            maxSt,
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

        const maxSt = Number(maxStudents);
        if (Number.isNaN(maxSt) || maxSt < 1 || maxSt > 200) {
            throw new (require('../core/error.response').BadRequestError)('Số sinh viên tối đa phải từ 1 đến 200');
        }

        const stD = new Date(startDate);
        const enD = new Date(endDate);
        if(stD.getTime() === enD.getTime()) {
            throw new (require('../core/error.response').BadRequestError)('Ngày bắt đầu và ngày kết thúc không được trùng nhau');
        }
        else if(enD.getTime() < stD.getTime()) {
            // Ngày kết thúc phải sau ngày bắt đầu
            throw new (require('../core/error.response').BadRequestError)('Ngày kết thúc không được trước ngày bắt đầu');
        }

        // Kiểm tra trùng theo tổ hợp (courseId + teacherId + semester)
        const existingOpenCourse = await OpenCourseService.findByCourseTeacherSemester(
            courseId,
            teacherId,
            semester,
        );
        if (existingOpenCourse) {
            throw new (require('../core/error.response').BadRequestError)(
                'Môn học mở trùng giảng viên và học kỳ',
            );
        }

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
