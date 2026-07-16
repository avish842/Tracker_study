import api from './axios';

export const getSubtopics = async (params) => {
  const { data } = await api.get('/subtopics', { params });
  return data;
};

export const getSubtopic = async (id) => {
  const { data } = await api.get(`/subtopics/${id}`);
  return data;
};

export const createSubtopic = async (body) => {
  const { data } = await api.post('/subtopics', body);
  return data;
};

export const updateSubtopic = async (id, body) => {
  const { data } = await api.put(`/subtopics/${id}`, body);
  return data;
};

export const deleteSubtopic = async (id) => {
  const { data } = await api.delete(`/subtopics/${id}`);
  return data;
};
