const express = require('express');
const router = express.Router();

const { asyncHandler, authUser } = require('../auth/checkAuth');
const attendanceController = require('../controller/attendance.controller');

// Lấy điểm danh theo học phần
router.get('/courses/:openCourseId', authUser, asyncHandler(attendanceController.getAttendance));

// Lưu điểm danh
router.post('/courses/:openCourseId', authUser, asyncHandler(attendanceController.saveAttendance));

// Lấy số buổi tiếp theo
router.get('/courses/:openCourseId/next-session', authUser, asyncHandler(attendanceController.getNextSession));

module.exports = router;
