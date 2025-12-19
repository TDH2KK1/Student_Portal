import { apiClient } from './axiosClient';
import { request } from './request';

const apiMajors = '/api/majors';

export const requestCreateMajor = async (data) => {
    const res = await apiClient.post(`${apiMajors}/create`, data);
    return res.data;
};

export const requestGetMajors = async ({ page = 1, limit = 10, search = '' } = {}) => {
    const res = await apiClient.get(`${apiMajors}/list`, {
        params: { page, limit, search },
    });
    return res.data;
};

export const requestUpdateMajor = async (id, data) => {
    const res = await apiClient.put(`${apiMajors}/update/${id}`, data);
    return res.data;
};

export const requestDeleteMajor = async (id) => {
    const res = await apiClient.delete(`${apiMajors}/delete/${id}`);
    return res.data;
};
