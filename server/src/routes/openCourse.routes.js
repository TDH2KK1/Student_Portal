const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const openCourseController = require('../controller/openCourse.controller');

router.post('/create', authAdmin, asyncHandler(openCourseController.createOpenCourse));
router.get('/list', authAdmin, asyncHandler(openCourseController.getOpenCourses));

module.exports = router;
