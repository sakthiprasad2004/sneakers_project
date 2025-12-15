import { api } from './api';

export const createOrder = async (items) => {
  const { data } = await api.post('/orders', { items });
  return data;
};

export const getMyOrders = async () => {
  const { data } = await api.get('/orders/mine');
  return data;
};
