import { apiClient } from './axiosClient';
import { request } from './request';

const apiRole = '/api/roles';

export const requestGetAllRoles = async () => {
    const res = await apiClient.get(`${apiRole}/all`);
    return res.data;
};
