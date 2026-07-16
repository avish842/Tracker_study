import api from './axios';

export const getAchievements = async (params) => {
  const { data } = await api.get('/achievements', { params });
  return data;
};

export const getUserAchievements = async () => {
  const { data } = await api.get('/achievements/me');
  return data;
};

export const unlockAchievement = async (id) => {
  const { data } = await api.post(`/achievements/${id}/unlock`);
  return data;
};
