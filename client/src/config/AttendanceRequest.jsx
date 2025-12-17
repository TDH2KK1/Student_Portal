import { apiClient } from './axiosClient';

const apiAttendance = '/api/attendance';

// Lấy điểm danh theo học phần
export const requestGetAttendance = async (openCourseId) => {
    const res = await apiClient.get(`${apiAttendance}/courses/${openCourseId}`);
    return res.data;
};

// Lưu điểm danh
export const requestSaveAttendance = async (openCourseId, data) => {
    const res = await apiClient.post(`${apiAttendance}/courses/${openCourseId}`, data);
    return res.data;
};

// Lấy số buổi tiếp theo
export const requestGetNextSession = async (openCourseId) => {
    const res = await apiClient.get(`${apiAttendance}/courses/${openCourseId}/next-session`);
    return res.data;
};
