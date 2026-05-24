import useUiStore from '@/store/uiStore'

export function useToast() {
  const showToast = useUiStore((s) => s.showToast)
  return { toast: showToast }
}
