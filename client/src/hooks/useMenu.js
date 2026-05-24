import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { menuApi } from '@/api/menu.api'
import useUiStore from '@/store/uiStore'

export function useMenuItems(params) {
  return useQuery({
    queryKey: ['menu-items', params],
    queryFn: () => menuApi.getAll(params).then((res) => res.data.data),
  })
}

export function useMenuItem(id) {
  return useQuery({
    queryKey: ['menu-item', id],
    queryFn: () => menuApi.getById(id).then((res) => res.data.data),
    enabled: !!id,
  })
}

export function useMenuCategories() {
  return useQuery({
    queryKey: ['menu-categories'],
    queryFn: () => menuApi.getCategories().then((res) => res.data.data),
  })
}

export function useCreateMenuItem() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: (data) => menuApi.create(data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] })
      showToast('Menu item created', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to create menu item', 'error')
    },
  })
}

export function useUpdateMenuItem() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: ({ id, data }) => menuApi.update(id, data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] })
      showToast('Menu item updated', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to update menu item', 'error')
    },
  })
}

export function useDeleteMenuItem() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: (id) => menuApi.delete(id).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] })
      showToast('Menu item deleted', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to delete menu item', 'error')
    },
  })
}
