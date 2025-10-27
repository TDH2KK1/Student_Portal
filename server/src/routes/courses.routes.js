const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const coursesController = require('../controller/courses.controller');

router.post('/create', authAdmin, asyncHandler(coursesController.createCourse));
router.get('/list', authAdmin, asyncHandler(coursesController.getCourses));
// router.put('/update/:id', authAdmin, asyncHandler(coursesController.updateCourse));
// router.delete('/delete/:id', authAdmin, asyncHandler(coursesController.deleteCourse));

module.exports = router;
