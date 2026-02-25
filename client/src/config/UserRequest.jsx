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

export const requestLogout = async () => {
    const res = await apiClient.post(`${apiUser}/logout`);
    return res.data;
};

export const requestDeleteUser = async (id) => {
    const res = await apiClient.delete(`${apiUser}/delete-user/${id}`);
    return res.data;
};

export const requestUpdateTeacher = async (id, data) => {
    const res = await request.put(`${apiUser}/update-teacher/${id}`, data);
    return res.data;
};

export const requestUpdateStaff = async (id, data) => {
    const res = await request.put(`${apiUser}/admin/staff/${id}`, data);
    return res.data;
};

export const requestUpdateProfile = async (data) => {
    const res = await apiClient.put(`${apiUser}/profile`, data);
    return res.data;
};

export const requestChangePassword = async (data) => {
    const res = await apiClient.put(`${apiUser}/change-password`, data);
    return res.data;
};

export const requestForgotPassword = async (email) => {
    const res = await request.post(`${apiUser}/forgot-password`, { email });
    return res.data;
};

export const requestResetPassword = async (payload) => {
    const res = await request.post(`${apiUser}/reset-password`, payload);
    return res.data;
};
