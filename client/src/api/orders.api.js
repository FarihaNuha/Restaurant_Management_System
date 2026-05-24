import apiClient from './axios'

export const ordersApi = {
  getAll: (params) => apiClient.get('/orders', { params }),
  getById: (id) => apiClient.get(`/orders/${id}`),
  create: (data) => apiClient.post('/orders', data),
  updateStatus: (id, data) => apiClient.patch(`/orders/${id}/status`, data),
  delete: (id) => apiClient.delete(`/orders/${id}`),
}
