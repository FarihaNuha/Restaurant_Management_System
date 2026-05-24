import { useQuery } from '@tanstack/react-query'
import { dashboardApi } from '@/api/dashboard.api'

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => dashboardApi.getStats().then((res) => res.data.data),
    refetchInterval: 30000,
  })
}

export function useRevenueChart(days = 7) {
  return useQuery({
    queryKey: ['revenue-chart', days],
    queryFn: () => dashboardApi.getRevenue(days).then((res) => res.data.data),
  })
}

export function usePopularDishes() {
  return useQuery({
    queryKey: ['popular-dishes'],
    queryFn: () => dashboardApi.getPopularDishes().then((res) => res.data.data),
  })
}

export function useRecentOrders() {
  return useQuery({
    queryKey: ['recent-orders'],
    queryFn: () => dashboardApi.getRecentOrders().then((res) => res.data.data),
    refetchInterval: 15000,
  })
}
