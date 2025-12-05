import { apiClient } from './axiosClient';
import { request } from './request';

const apiOpenCourse = '/api/open-courses';

export const requestCreateOpenCourse = async (data) => {
    const res = await apiClient.post(`${apiOpenCourse}/create`, data);
    return res.data;
};

export const requestGetOpenCourses = async () => {
    const res = await apiClient.get(`${apiOpenCourse}/list`);
    return res.data;
};

export const requestUpdateOpenCourse = async (id, data) => {
    const res = await apiClient.put(`${apiOpenCourse}/update/${id}`, data);
    return res.data;
};

export const requestDeleteOpenCourse = async (id) => {
    const res = await apiClient.delete(`${apiOpenCourse}/delete/${id}`);
    return res.data;
};
