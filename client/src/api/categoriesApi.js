import api from './axios';

export const getCategories = async (params) => {
  const { data } = await api.get('/categories', { params });
  return data;
};

export const getCategory = async (id) => {
  const { data } = await api.get(`/categories/${id}`);
  return data;
};

export const createCategory = async (body) => {
  const { data } = await api.post('/categories', body);
  return data;
};

export const updateCategory = async (id, body) => {
  const { data } = await api.put(`/categories/${id}`, body);
  return data;
};

export const deleteCategory = async (id) => {
  const { data } = await api.delete(`/categories/${id}`);
  return data;
};
