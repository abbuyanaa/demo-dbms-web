import axios from 'axios';
const config = require('@/config');
// import https from 'https';

const { isServer, API_URL } = config;

const baseURL = isServer ? API_URL : '/api';

const axiosAPI = axios.create({
  baseURL,
  withCredentials: true,
  // httpsAgent: new https.Agent({
  //   rejectUnauthorized: false,
  // }),
  // paramsSerializer: (params) => {
  //   const str = new URLSearchParams(params).toString();
  //   return str;
  // },
});

const axiosAPISilent = axios.create({
  baseURL,
  withCredentials: true,
});

export { axiosAPI, axiosAPISilent };
