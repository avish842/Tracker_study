import api from './axios';

export const getNotes = async (params) => {
  const { data } = await api.get('/notes', { params });
  return data;
};

export const getNote = async (id) => {
  const { data } = await api.get(`/notes/${id}`);
  return data;
};

export const createNote = async (body) => {
  const { data } = await api.post('/notes', body);
  return data;
};

export const updateNote = async (id, body) => {
  const { data } = await api.put(`/notes/${id}`, body);
  return data;
};

export const deleteNote = async (id) => {
  const { data } = await api.delete(`/notes/${id}`);
  return data;
};
