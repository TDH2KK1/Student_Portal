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
