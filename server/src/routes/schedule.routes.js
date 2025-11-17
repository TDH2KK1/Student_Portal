const express = require('express');
const router = express.Router();
const scheduleController = require('../controller/schedule.controller');
const { asyncHandler } = require('../auth/checkAuth');

// Check conflicts
router.post('/check-conflicts', asyncHandler(scheduleController.checkConflicts));

// Bulk create
router.post('/bulk', asyncHandler(scheduleController.bulkCreateSchedules));

// Get schedules by teacher
router.get('/teacher/:teacherId', asyncHandler(scheduleController.getSchedulesByTeacher));

// Get schedules by student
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

// Delete schedule
router.delete('/:id', asyncHandler(scheduleController.deleteSchedule));

module.exports = router;
