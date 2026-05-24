import apiClient from './axios'

export const dashboardApi = {
  getStats: () => apiClient.get('/dashboard/stats'),
  getRevenue: (days) => apiClient.get('/dashboard/revenue', { params: { days } }),
  getPopularDishes: () => apiClient.get('/dashboard/popular-dishes'),
  getRecentOrders: () => apiClient.get('/dashboard/recent-orders'),
}
