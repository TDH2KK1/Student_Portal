const express = require('express');
const router = express.Router();

const { asyncHandler, authStaff } = require('../auth/checkAuth');
const staffController = require('../controller/staff.controller');

// ============================================================================
// CLASS ROUTES - Staff có thể thêm và cập nhật lớp (KHÔNG XÓA)
// ============================================================================
router.post('/classes', authStaff, asyncHandler(staffController.createClass));
router.put('/classes/:classId', authStaff, asyncHandler(staffController.updateClass));
router.get('/classes', authStaff, asyncHandler(staffController.getClasses));

// ============================================================================
// SCHEDULE ROUTES - Staff có thể thêm và cập nhật lịch học (KHÔNG XÓA)
// ============================================================================
router.post('/schedules', authStaff, asyncHandler(staffController.createSchedule));
router.put('/schedules/:scheduleId', authStaff, asyncHandler(staffController.updateSchedule));
router.get('/schedules', authStaff, asyncHandler(staffController.getSchedules));

// ============================================================================
// STUDENT ROUTES - Staff có thể thêm và cập nhật sinh viên (KHÔNG XÓA)
// ============================================================================
router.post('/students', authStaff, asyncHandler(staffController.createStudent));
router.put('/students/:studentId', authStaff, asyncHandler(staffController.updateStudent));
router.get('/students', authStaff, asyncHandler(staffController.getStudents));

module.exports = router;
