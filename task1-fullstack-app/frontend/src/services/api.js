import axios from 'axios';
const API = axios.create({
  baseURL: 'http://localhost:5002/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true
});
export const signup = (userData) => API.post('/auth/signup', userData);
export const login = (userData) => API.post('/auth/login', userData);
export const logout = () => API.post('/auth/logout');
export const getMe = () => API.get('/auth/me');
export default API;
