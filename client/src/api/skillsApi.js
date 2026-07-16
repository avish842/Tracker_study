import api from './axios';

export const getSkills = async (params) => {
  const { data } = await api.get('/skills', { params });
  return data;
};

export const getSkill = async (id) => {
  const { data } = await api.get(`/skills/${id}`);
  return data;
};

export const createSkill = async (body) => {
  const { data } = await api.post('/skills', body);
  return data;
};

export const updateSkill = async (id, body) => {
  const { data } = await api.put(`/skills/${id}`, body);
  return data;
};

export const deleteSkill = async (id) => {
  const { data } = await api.delete(`/skills/${id}`);
  return data;
};
