const { OK } = require('../core/success.response');
const StatisticsService = require('../services/statistics.service');

class StatisticsController {
    /**
     * Get all dashboard statistics
     * GET /api/statistics
     */
    async getDashboardStats(req, res) {
        const stats = await StatisticsService.getDashboardStats();
        const topFaculties = await StatisticsService.getTopFaculties();
        const recentActivities = await StatisticsService.getRecentActivities();
        const quickStats = await StatisticsService.getQuickStats();

        const data = {
            stats,
            topFaculties,
            recentActivities,
            quickStats,
        };

        return new OK({ message: 'Lấy thống kê thành công', metadata: data }).send(res);
    }

    /**
     * Get overview stats only
     * GET /api/statistics/overview
     */
    async getOverviewStats(req, res) {
        const stats = await StatisticsService.getDashboardStats();
        return new OK({ message: 'success', metadata: stats }).send(res);
    }

    /**
     * Get top faculties
     * GET /api/statistics/faculties
     */
    async getTopFaculties(req, res) {
        const topFaculties = await StatisticsService.getTopFaculties();
        return new OK({ message: 'success', metadata: topFaculties }).send(res);
    }

    /**
     * Get recent activities
     * GET /api/statistics/activities
     */
    async getRecentActivities(req, res) {
        const recentActivities = await StatisticsService.getRecentActivities();
        return new OK({ message: 'success', metadata: recentActivities }).send(res);
    }

    /**
     * Get course stats by semester
     * GET /api/statistics/semesters
     */
    async getCourseStatsBySemester(req, res) {
        const semesterStats = await StatisticsService.getCourseStatsBySemester();
        return new OK({ message: 'success', metadata: semesterStats }).send(res);
    }

    /**
     * Get quick stats
     * GET /api/statistics/quick
     */
    async getQuickStats(req, res) {
        const quickStats = await StatisticsService.getQuickStats();
        return new OK({ message: 'success', metadata: quickStats }).send(res);
    }
}

module.exports = new StatisticsController();
