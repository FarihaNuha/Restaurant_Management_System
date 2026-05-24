import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ordersApi } from '@/api/orders.api'
import useUiStore from '@/store/uiStore'

export function useOrders(params) {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => ordersApi.getAll(params).then((res) => res.data.data),
  })
}

export function useOrder(id) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => ordersApi.getById(id).then((res) => res.data.data),
    enabled: !!id,
  })
}

export function useCreateOrder() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: (data) => ordersApi.create(data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      showToast('Order created', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to create order', 'error')
    },
  })
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: ({ id, data }) => ordersApi.updateStatus(id, data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      showToast('Order status updated', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to update order', 'error')
    },
  })
}
