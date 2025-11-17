const { OK } = require('../core/success.response');
const scheduleService = require('../services/schedule.service');

class ScheduleController {
    // Get all schedules
    getAllSchedules = async (req, res, next) => {
        new OK({
            message: 'Lấy danh sách lịch học thành công',
            metadata: await scheduleService.getAllSchedules(),
        }).send(res);
    };

    // Get schedule by ID
    getScheduleById = async (req, res, next) => {
        new OK({
            message: 'Lấy thông tin lịch học thành công',
            metadata: await scheduleService.getScheduleById(req.params.id),
        }).send(res);
    };

    // Get schedules by teacher
    getSchedulesByTeacher = async (req, res, next) => {
        new OK({
            message: 'Lấy lịch học của giảng viên thành công',
            metadata: await scheduleService.getSchedulesByTeacher(req.params.teacherId),
        }).send(res);
    };

    // Get schedules by open course
    getSchedulesByOpenCourse = async (req, res, next) => {
        new OK({
            message: 'Lấy lịch học của học phần thành công',
            metadata: await scheduleService.getSchedulesByOpenCourse(req.params.openCourseId),
        }).send(res);
    };

    // Create schedule
    createSchedule = async (req, res, next) => {
        new OK({
            message: 'Tạo lịch học thành công',
            metadata: await scheduleService.createSchedule(req.body),
        }).send(res);
    };

    // Update schedule
    updateSchedule = async (req, res, next) => {
        new OK({
            message: 'Cập nhật lịch học thành công',
            metadata: await scheduleService.updateSchedule(req.params.id, req.body),
        }).send(res);
    };

    // Delete schedule
    deleteSchedule = async (req, res, next) => {
        new OK({
            message: 'Xóa lịch học thành công',
            metadata: await scheduleService.deleteSchedule(req.params.id),
        }).send(res);
    };

    // Bulk create schedules
    bulkCreateSchedules = async (req, res, next) => {
        new OK({
            message: 'Tạo nhiều lịch học thành công',
            metadata: await scheduleService.bulkCreateSchedules(req.body),
        }).send(res);
    };

    // Check schedule conflicts
    checkConflicts = async (req, res, next) => {
        new OK({
            message: 'Kiểm tra xung đột lịch học',
            metadata: await scheduleService.checkConflicts(req.body),
        }).send(res);
    };

    // Get schedules for a student
    getSchedulesByStudent = async (req, res, next) => {
        new OK({
            message: 'Lấy lịch học của sinh viên thành công',
            metadata: await scheduleService.getSchedulesByStudent(req.params.studentId),
        }).send(res);
    };

    // Get my schedule (authenticated user)
    getMySchedule = async (req, res, next) => {
        const { id } = req.user;
        new OK({
            message: 'Lấy lịch học của bạn thành công',
            metadata: await scheduleService.getSchedulesByStudent(id),
        }).send(res);
    };
}

module.exports = new ScheduleController();
