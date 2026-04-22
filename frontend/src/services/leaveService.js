import api from '../api/api';
export const applyLeave = (payload) => api.post('/leaves', payload);
export const getMyLeaves = () => api.get('/leaves/me');
