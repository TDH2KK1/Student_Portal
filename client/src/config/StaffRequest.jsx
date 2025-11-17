import { apiClient } from './axiosClient';

const apiStaff = '/api/staff';

// ============================================================================
// CLASS REQUESTS
// ============================================================================

export const requestGetStaffClasses = async () => {
    const res = await apiClient.get(`${apiStaff}/classes`);
    return res.data;
};

export const requestCreateStaffClass = async (data) => {
    const res = await apiClient.post(`${apiStaff}/classes`, data);
    return res.data;
};

export const requestUpdateStaffClass = async (classId, data) => {
    const res = await apiClient.put(`${apiStaff}/classes/${classId}`, data);
    return res.data;
};

// ============================================================================
// SCHEDULE REQUESTS
// ============================================================================

export const requestGetStaffSchedules = async () => {
    const res = await apiClient.get(`${apiStaff}/schedules`);
    return res.data;
};

export const requestCreateStaffSchedule = async (data) => {
    const res = await apiClient.post(`${apiStaff}/schedules`, data);
    return res.data;
};

export const requestUpdateStaffSchedule = async (scheduleId, data) => {
    const res = await apiClient.put(`${apiStaff}/schedules/${scheduleId}`, data);
    return res.data;
};

// ============================================================================
// STUDENT REQUESTS
// ============================================================================

export const requestGetStaffStudents = async () => {
    const res = await apiClient.get(`${apiStaff}/students`);
    return res.data;
};

export const requestCreateStaffStudent = async (data) => {
    const res = await apiClient.post(`${apiStaff}/students`, data);
    return res.data;
};

export const requestUpdateStaffStudent = async (studentId, data) => {
    const res = await apiClient.put(`${apiStaff}/students/${studentId}`, data);
    return res.data;
};
