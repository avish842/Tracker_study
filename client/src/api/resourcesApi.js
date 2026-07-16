import api from './axios';

export const getResources = async (params) => {
  const { data } = await api.get('/resources', { params });
  return data;
};

export const getResource = async (id) => {
  const { data } = await api.get(`/resources/${id}`);
  return data;
};

export const createResource = async (body) => {
  const { data } = await api.post('/resources', body);
  return data;
};

export const updateResource = async (id, body) => {
  const { data } = await api.put(`/resources/${id}`, body);
  return data;
};

export const deleteResource = async (id) => {
  const { data } = await api.delete(`/resources/${id}`);
  return data;
};
