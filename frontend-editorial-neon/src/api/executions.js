import { apiRequest } from './client';

export async function createExecution(token, payload) {
  const response = await apiRequest('/executions', {
    method: 'POST',
    token,
    body: payload
  });
  return response.data;
}

export async function fetchExecutions(token) {
  const response = await apiRequest('/executions', { token });
  return response.data;
}

export async function fetchExecutionById(token, id) {
  const response = await apiRequest(`/executions/${id}`, { token });
  return response.data;
}

export async function cancelExecutionRequest(token, id) {
  const response = await apiRequest(`/executions/${id}/cancel`, {
    method: 'POST',
    token
  });
  return response.data;
}

export async function retryExecutionRequest(token, id) {
  const response = await apiRequest(`/executions/${id}/retry`, {
    method: 'POST',
    token
  });
  return response.data;
}
