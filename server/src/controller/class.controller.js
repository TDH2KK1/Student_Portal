const ClassService = require('../services/class.service');
const { Created, OK } = require('../core/success.response');

class ClassController {
    async createClass(req, res) {
        const { 
            classCode, 
            className, 
            facultyId, 
            teacherId 
        } = req.body;
        const existingClassName = await ClassService.findByName(className);
        const existingTeacher = await ClassService.findByTeacherID(teacherId);
        const existingClassCode = await ClassService.findByClassID(classCode);

        // Kiểm tra trùng mã lớp
        if (existingClassCode) {
            throw new (require('../core/error.response').BadRequestError)(
                'Mã lớp đã tồn tại, vui lòng nhập mã khác',
            );
        }

        // Kiểm tra trùng tên lớp
        if (existingClassName) {
            throw new (require('../core/error.response').BadRequestError)(
                'Tên lớp đã tồn tại, vui lòng nhập tên khác',
            );
        }

        // Kiểm tra giáo viên đã được phân công lớp chưa
        if (existingTeacher) {
            throw new (require('../core/error.response').BadRequestError)(
                'Giáo viên này đã được phân công lớp khác, vui lòng chọn giáo viên khác',
            );
        }
        
        const classData = await ClassService.createClass(
            classCode, 
            className, 
            facultyId, 
            teacherId
        );

        new Created({
            message: 'Tạo lớp thành công',
            metadata: classData,
        }).send(res);
    }
    
    async getClasses(req, res) {
        const { page = 1, limit = 10, search = '' } = req.query;
        const result = await ClassService.getClasses({ page, limit, search });
        new OK({
            message: 'Lấy danh sách lớp thành công',
            metadata: result.data,
            pagination: result.pagination,
        }).send(res);
    }

    async updateClass(req, res) {
        const { id } = req.params;

        const { 
            classCode, 
            className, 
            facultyId, 
            teacherId 
        } = req.body;

        const existingClassName = await ClassService.findByName(className);
        const existingTeacher = await ClassService.findByTeacherID(teacherId);

        // Kiểm tra trùng tên lớp
        if (existingClassName && existingClassName.id !== id) {
            throw new (require('../core/error.response').BadRequestError)(
                'Tên lớp đã tồn tại, vui lòng nhập tên khác',
            );
        }

        // Kiểm tra giáo viên đã được phân công lớp chưa
        if (existingTeacher && existingTeacher.id !== id) {
            throw new (require('../core/error.response').BadRequestError)(
                'Giáo viên này đã được phân công lớp khác, vui lòng chọn giáo viên khác',
            );
        }

        const classData = await ClassService.updateClass(
            id, 
            classCode, 
            className, 
            facultyId, 
            teacherId
        );

        new OK({
            message: 'Cập nhật lớp thành công',
            metadata: classData,
        }).send(res);
    }

    async deleteClass(req, res) {
        const { id } = req.params;
        const classData = await ClassService.deleteClass(id);
        new OK({
            message: 'Xóa lớp thành công',
            metadata: classData,
        }).send(res);
    }
}

module.exports = new ClassController();
