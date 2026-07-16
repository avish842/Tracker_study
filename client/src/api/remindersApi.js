import api from './axios';

export const getReminders = async (params) => {
  const { data } = await api.get('/reminders', { params });
  return data;
};

export const createReminder = async (body) => {
  const { data } = await api.post('/reminders', body);
  return data;
};

export const updateReminder = async (id, body) => {
  const { data } = await api.put(`/reminders/${id}`, body);
  return data;
};

export const deleteReminder = async (id) => {
  const { data } = await api.delete(`/reminders/${id}`);
  return data;
};
