import { apiClient } from './axiosClient';
import { request } from './request';

const apiClass = '/api/classes';

export const requestCreateClass = async (data) => {
    const res = await apiClient.post(`${apiClass}/create`, data);
    return res.data;
};

export const requestGetClasses = async () => {
    const res = await apiClient.get(`${apiClass}/list`);
    return res.data;
};

export const requestUpdateClass = async (id, data) => {
    const res = await apiClient.put(`${apiClass}/update/${id}`, data);
    return res.data;
};

export const requestDeleteClass = async (id) => {
    const res = await apiClient.delete(`${apiClass}/delete/${id}`);
    return res.data;
};
