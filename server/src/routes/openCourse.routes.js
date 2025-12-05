const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const openCourseController = require('../controller/openCourse.controller');

router.post('/create', authAdmin, asyncHandler(openCourseController.createOpenCourse));
router.get('/list', asyncHandler(openCourseController.getOpenCourses));
router.put('/update/:id', authAdmin, asyncHandler(openCourseController.updateOpenCourse));
router.delete('/delete/:id', authAdmin, asyncHandler(openCourseController.deleteOpenCourse));

module.exports = router;
