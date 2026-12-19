import axios from 'axios';

import { BASE_URL } from './endpoints.ts';

const API_TIMEOUT = 10_000;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  },
});
