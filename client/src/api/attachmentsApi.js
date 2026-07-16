import api from './axios';

export const getAttachments = async (params) => {
  const { data } = await api.get('/attachments', { params });
  return data;
};

export const uploadAttachment = async (formData) => {
  const { data } = await api.post('/attachments', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

export const deleteAttachment = async (id) => {
  const { data } = await api.delete(`/attachments/${id}`);
  return data;
};
