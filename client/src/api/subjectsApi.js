import api from './axios';

export const getSubjects = async (params) => {
  const { data } = await api.get('/subjects', { params });
  return data;
};

export const getSubject = async (id) => {
  const { data } = await api.get(`/subjects/${id}`);
  return data;
};

export const createSubject = async (body) => {
  const { data } = await api.post('/subjects', body);
  return data;
};

export const updateSubject = async (id, body) => {
  const { data } = await api.put(`/subjects/${id}`, body);
  return data;
};

export const deleteSubject = async (id) => {
  const { data } = await api.delete(`/subjects/${id}`);
  return data;
};
