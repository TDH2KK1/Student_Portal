const express = require('express');
const router = express.Router();
const scheduleController = require('../controller/schedule.controller');
const { asyncHandler, authUser, authAdminOnly } = require('../auth/checkAuth');

// Check conflicts
router.post('/check-conflicts', asyncHandler(scheduleController.checkConflicts));

// Bulk create
router.post('/bulk', asyncHandler(scheduleController.bulkCreateSchedules));

// Get schedules by teacher
router.get('/teacher/:teacherId', asyncHandler(scheduleController.getSchedulesByTeacher));

// Get schedules by student (authenticated)
router.get('/my-schedule', authUser, asyncHandler(scheduleController.getMySchedule));

// Get schedules by student (by ID - for admin)
router.get('/student/:studentId', asyncHandler(scheduleController.getSchedulesByStudent));

// Get schedules by open course
router.get('/open-course/:openCourseId', asyncHandler(scheduleController.getSchedulesByOpenCourse));

// Get all schedules
router.get('/', asyncHandler(scheduleController.getAllSchedules));

// Get schedule by ID
router.get('/:id', asyncHandler(scheduleController.getScheduleById));

// Create schedule
router.post('/', asyncHandler(scheduleController.createSchedule));

// Update schedule
router.put('/:id', asyncHandler(scheduleController.updateSchedule));

// Delete schedule (chỉ admin, không phải staff)
router.delete('/:id', authAdminOnly, asyncHandler(scheduleController.deleteSchedule));

module.exports = router;
