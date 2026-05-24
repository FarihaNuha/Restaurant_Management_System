import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { reservationsApi } from '@/api/reservations.api'
import useUiStore from '@/store/uiStore'

export function useReservations(params) {
  return useQuery({
    queryKey: ['reservations', params],
    queryFn: () => reservationsApi.getAll(params).then((res) => res.data.data),
  })
}

export function useReservation(id) {
  return useQuery({
    queryKey: ['reservation', id],
    queryFn: () => reservationsApi.getById(id).then((res) => res.data.data),
    enabled: !!id,
  })
}

export function useCreateReservation() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: (data) => reservationsApi.create(data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] })
      showToast('Reservation created', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to create reservation', 'error')
    },
  })
}

export function useUpdateReservation() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: ({ id, data }) => reservationsApi.update(id, data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] })
      showToast('Reservation updated', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to update reservation', 'error')
    },
  })
}
