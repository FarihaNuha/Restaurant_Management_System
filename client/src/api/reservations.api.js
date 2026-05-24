import apiClient from './axios'

export const reservationsApi = {
  getAll: (params) => apiClient.get('/reservations', { params }),
  getById: (id) => apiClient.get(`/reservations/${id}`),
  create: (data) => apiClient.post('/reservations', data),
  update: (id, data) => apiClient.put(`/reservations/${id}`, data),
  delete: (id) => apiClient.delete(`/reservations/${id}`),
}
