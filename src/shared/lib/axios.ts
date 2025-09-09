
import Axios from 'axios';
export const axios = Axios.create({ baseURL: '/api', withCredentials: true, timeout: 10000 });
axios.interceptors.response.use((res) => res, (err) => {
  if (err.response?.status === 401) { /* redirect to /login if needed */ }
  return Promise.reject(err);
});
