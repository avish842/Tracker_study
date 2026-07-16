import api from './axios';

export const getDashboardStats = async () => {
  const { data } = await api.get('/dashboard/stats');
  return data;
};

export const getRecentActivity = async () => {
  const { data } = await api.get('/dashboard/recent-activity');
  return data;
};

export const getUpcomingDeadlines = async () => {
  const { data } = await api.get('/dashboard/upcoming-deadlines');
  return data;
};

export const getStudyHoursChart = async (params) => {
  const { data } = await api.get('/dashboard/study-hours', { params });
  return data;
};
