const AttendanceService = require('../services/attendance.service');
const { OK } = require('../core/success.response');

class AttendanceController {
    /**
     * GET /api/attendance/courses/:openCourseId
     * Lấy danh sách điểm danh theo học phần
     */
    async getAttendance(req, res) {
        const { id: teacherId } = req.user;
        const { openCourseId } = req.params;

        const attendance = await AttendanceService.getAttendanceByOpenCourse(teacherId, openCourseId);
        new OK({ message: 'Lấy điểm danh thành công', metadata: attendance }).send(res);
    }

    /**
     * POST /api/attendance/courses/:openCourseId
     * Lưu điểm danh cho một buổi học
     */
    async saveAttendance(req, res) {
        const { id: teacherId } = req.user;
        const { openCourseId } = req.params;
        const attendanceData = req.body;

        const result = await AttendanceService.saveAttendance(teacherId, openCourseId, attendanceData);
        new OK({ message: 'Lưu điểm danh thành công', metadata: result }).send(res);
    }

    /**
     * GET /api/attendance/courses/:openCourseId/next-session
     * Lấy số buổi học tiếp theo
     */
    async getNextSession(req, res) {
        const { openCourseId } = req.params;

        const nextSession = await AttendanceService.getNextSessionNumber(openCourseId);
        new OK({ message: 'success', metadata: { nextSession } }).send(res);
    }
}

module.exports = new AttendanceController();
