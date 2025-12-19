import { apiClient } from './axiosClient';

/**
 * Lấy tất cả thống kê dashboard
 */
export const requestGetDashboardStats = async () => {
    const response = await apiClient.get('/api/statistics');
    return response.data;
};

/**
 * Lấy thống kê tổng quan
 */
export const requestGetOverviewStats = async () => {
    const response = await apiClient.get('/api/statistics/overview');
    return response.data;
};

/**
 * Lấy top khoa
 */
export const requestGetTopFaculties = async () => {
    const response = await apiClient.get('/api/statistics/faculties');
    return response.data;
};

/**
 * Lấy hoạt động gần đây
 */
export const requestGetRecentActivities = async () => {
    const response = await apiClient.get('/api/statistics/activities');
    return response.data;
};

/**
 * Lấy thống kê theo học kỳ
 */
export const requestGetSemesterStats = async () => {
    const response = await apiClient.get('/api/statistics/semesters');
    return response.data;
};

/**
 * Lấy quick stats
 */
export const requestGetQuickStats = async () => {
    const response = await apiClient.get('/api/statistics/quick');
    return response.data;
};
