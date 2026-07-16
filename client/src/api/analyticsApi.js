import api from './axios';

export const getAnalytics = async (params) => {
  const { data } = await api.get('/analytics', { params });
  return data;
};

export const getStudyAnalytics = async (params) => {
  const { data } = await api.get('/analytics/study', { params });
  return data;
};

export const getProductivityScore = async () => {
  const { data } = await api.get('/analytics/productivity');
  return data;
};

export const getHeatmapData = async (params) => {
  const { data } = await api.get('/analytics/heatmap', { params });
  return data;
};

export const getCategoryDistribution = async () => {
  const { data } = await api.get('/analytics/categories');
  return data;
};

export const getStreakData = async () => {
  const { data } = await api.get('/analytics/streak');
  return data;
};
