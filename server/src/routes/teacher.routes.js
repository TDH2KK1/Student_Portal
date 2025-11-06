const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const teacherController = require('../controller/teacher.controller');

router.get('/courses', authUser, asyncHandler(teacherController.getCourseOfTeacher));
router.get('/schedules', authUser, asyncHandler(teacherController.getScheduleOfTeacher));
router.get('/students', authUser, asyncHandler(teacherController.getStudentsOfTeacher));

module.exports = router;
