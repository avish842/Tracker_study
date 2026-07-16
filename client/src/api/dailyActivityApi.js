import api from './axios';

export const getDailyActivity = async (params) => {
  const { data } = await api.get('/daily-activity', { params });
  return data;
};

export const getTodayActivity = async () => {
  const { data } = await api.get('/daily-activity/today');
  return data;
};

export const logDailyActivity = async (body) => {
  const { data } = await api.post('/daily-activity', body);
  return data;
};
