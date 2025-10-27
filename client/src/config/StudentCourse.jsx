import { apiClient } from './axiosClient';
import { request } from './request';

const apiStudentCourse = '/api/student-open-courses';

export const requestCreateStudentCourse = async (data) => {
    const res = await apiClient.post(`${apiStudentCourse}/create`, data);
    return res.data;
};

export const requestGetStudentCourses = async () => {
    const res = await apiClient.get(`${apiStudentCourse}/list`);
    return res.data;
};

export const requestGetScoreStudent = async () => {
    const res = await apiClient.get(`${apiStudentCourse}/score`);
    return res.data;
};
