import api from './axios';

export const getRevisions = async (params) => {
  const { data } = await api.get('/revisions', { params });
  return data;
};

export const getDueRevisions = async () => {
  const { data } = await api.get('/revisions/due');
  return data;
};

export const createRevision = async (body) => {
  const { data } = await api.post('/revisions', body);
  return data;
};

export const reviewRevision = async (id, body) => {
  const { data } = await api.put(`/revisions/${id}/review`, body);
  return data;
};

export const deleteRevision = async (id) => {
  const { data } = await api.delete(`/revisions/${id}`);
  return data;
};
