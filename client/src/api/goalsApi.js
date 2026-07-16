import api from './axios';

export const getGoals = async (params) => {
  const { data } = await api.get('/goals', { params });
  return data;
};

export const getGoal = async (id) => {
  const { data } = await api.get(`/goals/${id}`);
  return data;
};

export const createGoal = async (body) => {
  const { data } = await api.post('/goals', body);
  return data;
};

export const updateGoal = async (id, body) => {
  const { data } = await api.put(`/goals/${id}`, body);
  return data;
};

export const deleteGoal = async (id) => {
  const { data } = await api.delete(`/goals/${id}`);
  return data;
};
