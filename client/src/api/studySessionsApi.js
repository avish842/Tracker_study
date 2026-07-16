import api from './axios';

export const getStudySessions = async (params) => {
  const { data } = await api.get('/study-sessions', { params });
  return data;
};

export const getStudySession = async (id) => {
  const { data } = await api.get(`/study-sessions/${id}`);
  return data;
};

export const createStudySession = async (body) => {
  const { data } = await api.post('/study-sessions', body);
  return data;
};

export const updateStudySession = async (id, body) => {
  const { data } = await api.put(`/study-sessions/${id}`, body);
  return data;
};

export const endStudySession = async (id, body) => {
  const { data } = await api.put(`/study-sessions/${id}/end`, body);
  return data;
};

export const deleteStudySession = async (id) => {
  const { data } = await api.delete(`/study-sessions/${id}`);
  return data;
};
