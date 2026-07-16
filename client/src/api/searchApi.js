import api from './axios';

export const globalSearch = async (query, params = {}) => {
  const { data } = await api.get('/search', { params: { q: query, ...params } });
  return data;
};
