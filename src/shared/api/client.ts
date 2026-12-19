import axios from 'axios';

const BASE_URL = 'https://api.github.com';
const API_TIMEOUT = 10_000;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  },
});
