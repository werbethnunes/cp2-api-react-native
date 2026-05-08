import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  config.headers['X-App-Name'] = 'ReactNativeClass';

  console.log('Request:', config.method, config.url);

  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log('Response:', response.status);
    return response;
  },
  (error: unknown) => {
    console.log('Erro global de API:', error);
    return Promise.reject(error);
  }
);