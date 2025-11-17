import { apiClient } from './axiosClient';

const apiAdmin = '/api';

// ============================================================================
// CLASS REQUESTS (Admin có full quyền: CRUD)
// ============================================================================

export const requestGetAdminClasses = async () => {
    const res = await apiClient.get(`${apiAdmin}/classes/list`);
    return res.data;
};

export const requestCreateAdminClass = async (data) => {
    const res = await apiClient.post(`${apiAdmin}/classes/create`, data);
    return res.data;
};

export const requestUpdateAdminClass = async (classId, data) => {
    // Note: Cần thêm endpoint update cho admin nếu chưa có
    const res = await apiClient.put(`${apiAdmin}/classes/${classId}`, data);
    return res.data;
};

export const requestDeleteAdminClass = async (classId) => {
    const res = await apiClient.delete(`${apiAdmin}/classes/${classId}`);
    return res.data;
};

// ============================================================================
// SCHEDULE REQUESTS (Admin có full quyền: CRUD)
// ============================================================================

export const requestGetAdminSchedules = async () => {
    const res = await apiClient.get(`${apiAdmin}/schedules`);
    return res.data;
};

export const requestCreateAdminSchedule = async (data) => {
    const res = await apiClient.post(`${apiAdmin}/schedules`, data);
    return res.data;
};

export const requestUpdateAdminSchedule = async (scheduleId, data) => {
    const res = await apiClient.put(`${apiAdmin}/schedules/${scheduleId}`, data);
    return res.data;
};

export const requestDeleteAdminSchedule = async (scheduleId) => {
    const res = await apiClient.delete(`${apiAdmin}/schedules/${scheduleId}`);
    return res.data;
};

// ============================================================================
// STUDENT/USER REQUESTS (Admin có full quyền: CRUD)
// ============================================================================

export const requestGetAdminStudents = async () => {
    const res = await apiClient.get(`${apiAdmin}/users/admin/users`);
    return res.data;
};

export const requestCreateAdminStudent = async (data) => {
    const res = await apiClient.post(`${apiAdmin}/users/register`, data);
    return res.data;
};

export const requestUpdateAdminStudent = async (studentId, data) => {
    const res = await apiClient.put(`${apiAdmin}/users/admin/students/${studentId}`, data);
    return res.data;
};

export const requestDeleteAdminStudent = async (studentId) => {
    // Note: Cần thêm endpoint delete cho admin nếu chưa có
    const res = await apiClient.delete(`${apiAdmin}/users/${studentId}`);
    return res.data;
};

// ============================================================================
// OTHER ADMIN REQUESTS
// ============================================================================

export const requestGetTeachers = async () => {
    const res = await apiClient.get(`${apiAdmin}/users/admin/teachers`);
    return res.data;
};

export const requestGetAllUsers = async () => {
    const res = await apiClient.get(`${apiAdmin}/users/admin/users`);
    return res.data;
};

