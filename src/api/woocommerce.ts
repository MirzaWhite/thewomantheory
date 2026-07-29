import axios from 'axios';
import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra as { wcBaseUrl?: string; wcConsumerKey?: string; wcConsumerSecret?: string } | undefined;
export const siteUrl = extra?.wcBaseUrl ?? 'https://thewomantheory.com';

export const woo = axios.create({ baseURL: `${siteUrl}/wp-json/wc/v3`, timeout: 15000 });
woo.interceptors.request.use((config) => {
  const key = extra?.wcConsumerKey || process.env.EXPO_PUBLIC_WC_CONSUMER_KEY;
  const secret = extra?.wcConsumerSecret || process.env.EXPO_PUBLIC_WC_CONSUMER_SECRET;
  if (key && secret) config.params = { ...(config.params || {}), consumer_key: key, consumer_secret: secret };
  return config;
});

export const wooApi = {
  products: (params = {}) => woo.get('/products', { params }).then(r => r.data),
  product: (id: number) => woo.get(`/products/${id}`).then(r => r.data),
  categories: () => woo.get('/products/categories', { params: { per_page: 100, hide_empty: true } }).then(r => r.data),
  createCustomer: (data: unknown) => woo.post('/customers', data).then(r => r.data),
  orders: (customer: number) => woo.get('/orders', { params: { customer } }).then(r => r.data),
  createOrder: (data: unknown) => woo.post('/orders', data).then(r => r.data),
};
