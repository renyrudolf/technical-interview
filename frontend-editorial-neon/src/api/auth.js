import { apiRequest } from './client';

export async function loginRequest(credentials) {
  const response = await apiRequest('/auth/login', {
    method: 'POST',
    body: credentials
  });

  return response.data;
}
