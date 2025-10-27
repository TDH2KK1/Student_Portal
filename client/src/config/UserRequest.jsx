import { apiClient } from './axiosClient';
import { request } from './request';

const apiUser = '/api/users';

export const requestLogin = async (data) => {
    const res = await request.post(`${apiUser}/login`, data);
    return res.data;
};

export const requestCreateUser = async (data) => {
    const res = await request.post(`${apiUser}/register`, data);
    return res.data;
};

export const requestGetAllUserAdmin = async () => {
    const res = await request.get(`${apiUser}/admin/users`);
    return res.data;
};

export const requestAuth = async () => {
    const res = await apiClient.get(`${apiUser}/auth`);
    return res.data;
};

export const requestRefreshToken = async () => {
    const res = await apiClient.get(`${apiUser}/refresh-token`);
    return res.data;
};

export const requestGetTeacher = async () => {
    const res = await request.get(`${apiUser}/admin/teachers`);
    return res.data;
};

export const requestUpdateStudent = async (id, data) => {
    const res = await request.put(`${apiUser}/admin/students/${id}`, data);
    return res.data;
};
