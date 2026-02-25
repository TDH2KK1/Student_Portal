const express = require('express');
const router = express.Router();

const { asyncHandler, authUser, authAdmin } = require('../auth/checkAuth');

const teacherController = require('../controller/teacher.controller');

router.get('/courses', authUser, asyncHandler(teacherController.getCourseOfTeacher));
router.get('/schedules', authUser, asyncHandler(teacherController.getScheduleOfTeacher));
router.get('/students', authUser, asyncHandler(teacherController.getStudentsOfTeacher));

// Grades management
router.get('/courses/:openCourseId/grades', authUser, asyncHandler(teacherController.getGradesByCourse));
router.put('/courses/:openCourseId/grades', authUser, asyncHandler(teacherController.bulkUpdateGrades));
router.get('/courses/:openCourseId/grades/export', authUser, asyncHandler(teacherController.exportGrades));
router.put('/grades/:studentOpenCourseId', authUser, asyncHandler(teacherController.updateStudentGrade));

module.exports = router;
