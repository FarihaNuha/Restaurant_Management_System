import apiClient from './axios'

export const menuApi = {
  getAll: (params) => apiClient.get('/menu', { params }),
  getById: (id) => apiClient.get(`/menu/${id}`),
  create: (data) => apiClient.post('/menu', data),
  update: (id, data) => apiClient.put(`/menu/${id}`, data),
  delete: (id) => apiClient.delete(`/menu/${id}`),
  getCategories: () => apiClient.get('/menu/categories'),
}
