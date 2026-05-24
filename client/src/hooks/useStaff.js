import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { staffApi } from '@/api/staff.api'
import useUiStore from '@/store/uiStore'

export function useStaff(params) {
  return useQuery({
    queryKey: ['staff', params],
    queryFn: () => staffApi.getAll(params).then((res) => res.data.data),
  })
}

export function useStaffMember(id) {
  return useQuery({
    queryKey: ['staff-member', id],
    queryFn: () => staffApi.getById(id).then((res) => res.data.data),
    enabled: !!id,
  })
}

export function useCreateStaff() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: (data) => staffApi.create(data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['staff'] })
      showToast('Staff member created', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to create staff member', 'error')
    },
  })
}

export function useUpdateStaff() {
  const queryClient = useQueryClient()
  const showToast = useUiStore((s) => s.showToast)

  return useMutation({
    mutationFn: ({ id, data }) => staffApi.update(id, data).then((res) => res.data.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['staff'] })
      showToast('Staff member updated', 'success')
    },
    onError: (error) => {
      showToast(error.response?.data?.message || 'Failed to update staff member', 'error')
    },
  })
}
