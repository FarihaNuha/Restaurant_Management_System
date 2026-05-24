import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { inventoryApi } from '@/api/inventory.api'
import useUiStore from '@/store/uiStore'

export function useInventory(params) {
  return useQuery({
    queryKey: ['inventory', params],
    queryFn: () => inventoryApi.getAll(params).then((res) => res.data.data),
  })
}

export function useInventoryItem(id) {
  return useQuery({
    queryKey: ['inventory-item', id],
    queryFn: () => inventoryApi.getById(id).then((res) => res.data.data),
    enabled: !!id,
  })
}

export function useInventoryCategories() {
  return useQuery({
    queryKey: ['inventory-categories'],
    queryFn: () => inventoryApi.getCategories().then((res) => res.data.data),
  })
}

export function useCreateInventoryItem() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: (data) => inventoryApi.create(data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] })
      showToast('Inventory item created', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to create item', 'error')
    },
  })
}

export function useUpdateInventoryItem() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: ({ id, data }) => inventoryApi.update(id, data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] })
      showToast('Inventory item updated', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to update item', 'error')
    },
  })
}
