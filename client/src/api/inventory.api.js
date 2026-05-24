import apiClient from './axios'

export const inventoryApi = {
  getAll: (params) => apiClient.get('/inventory', { params }),
  getById: (id) => apiClient.get(`/inventory/${id}`),
  create: (data) => apiClient.post('/inventory', data),
  update: (id, data) => apiClient.put(`/inventory/${id}`, data),
  delete: (id) => apiClient.delete(`/inventory/${id}`),
  getCategories: () => apiClient.get('/inventory/categories'),
}
