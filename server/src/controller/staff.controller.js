const staffService = require('../services/staff.service');
const { Created, OK } = require('../core/success.response');

class StaffController {
    // ============================================================================
    // CLASS MANAGEMENT
    // ============================================================================

    /**
     * Tạo lớp mới
     */
    createClass = async (req, res) => {
        const classData = await staffService.createClass(req.body);
        new Created({
            message: 'Tạo lớp thành công',
            metadata: classData,
        }).send(res);
    };

    /**
     * Cập nhật lớp
     */
    updateClass = async (req, res) => {
        const { classId } = req.params;
        const classData = await staffService.updateClass(classId, req.body);
        new OK({
            message: 'Cập nhật lớp thành công',
            metadata: classData,
        }).send(res);
    };

    /**
     * Lấy danh sách lớp
     */
    getClasses = async (req, res) => {
        const classes = await staffService.getClasses();
        new OK({
            message: 'Lấy danh sách lớp thành công',
            metadata: classes,
        }).send(res);
    };

    // ============================================================================
    // SCHEDULE MANAGEMENT
    // ============================================================================

    /**
     * Tạo lịch học mới
     */
    createSchedule = async (req, res) => {
        const scheduleData = await staffService.createSchedule(req.body);
        new Created({
            message: 'Tạo lịch học thành công',
            metadata: scheduleData,
        }).send(res);
    };

    /**
     * Cập nhật lịch học
     */
    updateSchedule = async (req, res) => {
        const { scheduleId } = req.params;
        const scheduleData = await staffService.updateSchedule(scheduleId, req.body);
        new OK({
            message: 'Cập nhật lịch học thành công',
            metadata: scheduleData,
        }).send(res);
    };

    /**
     * Lấy danh sách lịch học
     */
    getSchedules = async (req, res) => {
        const schedules = await staffService.getSchedules();
        new OK({
            message: 'Lấy danh sách lịch học thành công',
            metadata: schedules,
        }).send(res);
    };

    // ============================================================================
    // STUDENT MANAGEMENT
    // ============================================================================

    /**
     * Tạo sinh viên mới
     */
    createStudent = async (req, res) => {
        const studentData = await staffService.createStudent(req.body);
        new Created({
            message: 'Tạo sinh viên thành công',
            metadata: studentData,
        }).send(res);
    };

    /**
     * Cập nhật sinh viên
     */
    updateStudent = async (req, res) => {
        const { studentId } = req.params;
        const studentData = await staffService.updateStudent(studentId, req.body);
        new OK({
            message: 'Cập nhật sinh viên thành công',
            metadata: studentData,
        }).send(res);
    };

    /**
     * Lấy danh sách sinh viên
     */
    getStudents = async (req, res) => {
        const students = await staffService.getStudents();
        new OK({
            message: 'Lấy danh sách sinh viên thành công',
            metadata: students,
        }).send(res);
    };
}

module.exports = new StaffController();

