import api from '../api/api';
export const getMe = () => api.get('/users/me');
export const updateProfile = (payload) => api.put('/users/me', payload);
