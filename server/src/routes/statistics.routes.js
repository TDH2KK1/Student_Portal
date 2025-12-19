const express = require('express');
const router = express.Router();
const StatisticsController = require('../controller/statistics.controller');
const asyncHandler = require('../utils/asyncHandler');

// Get all dashboard statistics
router.get('/', asyncHandler(StatisticsController.getDashboardStats));

// Get overview stats only
router.get('/overview', asyncHandler(StatisticsController.getOverviewStats));

// Get top faculties
router.get('/faculties', asyncHandler(StatisticsController.getTopFaculties));

// Get recent activities
router.get('/activities', asyncHandler(StatisticsController.getRecentActivities));

// Get course stats by semester
router.get('/semesters', asyncHandler(StatisticsController.getCourseStatsBySemester));

// Get quick stats
router.get('/quick', asyncHandler(StatisticsController.getQuickStats));

module.exports = router;
