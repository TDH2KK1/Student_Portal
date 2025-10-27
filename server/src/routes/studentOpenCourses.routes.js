const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const studentOpenCoursesController = require('../controller/studentOpenCourses.controller');

router.post('/create', authUser, asyncHandler(studentOpenCoursesController.createStudentOpenCourse));
router.get('/list', authUser, asyncHandler(studentOpenCoursesController.getStudentOpenCourses));
router.get('/score', authUser, asyncHandler(studentOpenCoursesController.getScoreStudent));

module.exports = router;
