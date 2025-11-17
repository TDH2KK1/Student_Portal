import { apiClient } from './axiosClient';

const apiSchedule = '/api/schedules';

// Get all schedules
export const requestGetSchedules = async () => {
    const res = await apiClient.get(`${apiSchedule}`);
    return res.data;
};

// Get schedule by ID
export const requestGetScheduleById = async (id) => {
    const res = await apiClient.get(`${apiSchedule}/${id}`);
    return res.data;
};

// Get schedules by teacher
export const requestGetSchedulesByTeacher = async (teacherId) => {
    const res = await apiClient.get(`${apiSchedule}/teacher/${teacherId}`);
    return res.data;
};

// Get schedules by open course
export const requestGetSchedulesByOpenCourse = async (openCourseId) => {
    const res = await apiClient.get(`${apiSchedule}/open-course/${openCourseId}`);
    return res.data;
};

// Create schedule
export const requestCreateSchedule = async (data) => {
    const res = await apiClient.post(`${apiSchedule}`, data);
    return res.data;
};

// Update schedule
export const requestUpdateSchedule = async (id, data) => {
    const res = await apiClient.put(`${apiSchedule}/${id}`, data);
    return res.data;
};

// Delete schedule
export const requestDeleteSchedule = async (id) => {
    const res = await apiClient.delete(`${apiSchedule}/${id}`);
    return res.data;
};

// Bulk create schedules
export const requestBulkCreateSchedules = async (data) => {
    const res = await apiClient.post(`${apiSchedule}/bulk`, data);
    return res.data;
};

// Get schedules by student (by ID - for admin)
export const requestGetSchedulesByStudent = async (studentId) => {
    const res = await apiClient.get(`${apiSchedule}/student/${studentId}`);
    return res.data;
};

// Get my schedule (authenticated user)
export const requestGetMySchedule = async () => {
    const res = await apiClient.get(`${apiSchedule}/my-schedule`);
    return res.data;
};
