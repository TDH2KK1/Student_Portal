import { apiClient } from './axiosClient';
import { request } from './request';

const apiCourses = '/api/courses';

export const requestCreateCourse = async (data) => {
    const res = await apiClient.post(`${apiCourses}/create`, data);
    return res.data;
};

export const requestGetCourses = async () => {
    const res = await apiClient.get(`${apiCourses}/list`);
    return res.data;
};
