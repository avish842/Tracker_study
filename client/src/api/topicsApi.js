import api from './axios';

export const getTopics = async (params) => {
  const { data } = await api.get('/topics', { params });
  return data;
};

export const getTopic = async (id) => {
  const { data } = await api.get(`/topics/${id}`);
  return data;
};

export const createTopic = async (body) => {
  const { data } = await api.post('/topics', body);
  return data;
};

export const updateTopic = async (id, body) => {
  const { data } = await api.put(`/topics/${id}`, body);
  return data;
};

export const deleteTopic = async (id) => {
  const { data } = await api.delete(`/topics/${id}`);
  return data;
};

export const getTopicsBySubject = async (subjectId) => {
  const { data } = await api.get(`/subjects/${subjectId}/topics`);
  return data;
};
