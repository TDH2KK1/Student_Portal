import { apiClient } from './axiosClient';
import { request } from './request';

const apiDepartment = '/api/departments';

export const requestCreateDepartment = async (data) => {
    const res = await apiClient.post(`${apiDepartment}/create`, data);
    return res.data;
};

export const requestGetDepartments = async ({ page = 1, limit = 10, search = '' } = {}) => {
    const res = await apiClient.get(`${apiDepartment}/list`, {
        params: { page, limit, search },
    });
    return res.data;
};

export const requestUpdateDepartment = async (id, data) => {
    const res = await apiClient.put(`${apiDepartment}/update/${id}`, data);
    return res.data;
};

export const requestDeleteDepartment = async (id) => {
    const res = await apiClient.delete(`${apiDepartment}/delete/${id}`);
    return res.data;
};
