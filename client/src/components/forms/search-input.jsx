import { useState, useEffect } from 'react'
import { useDebounce } from '@/hooks/useDebounce'
import { cn } from '@/lib/utils'
import Input from '@/components/ui/input'

export default function SearchInput({ value: externalValue, onChange, placeholder = 'Search...', variant = 'search' }) {
  const [local, setLocal] = useState(externalValue || '')
  const debounced = useDebounce(local, 300)

  useEffect(() => { onChange?.(debounced) }, [debounced])
  useEffect(() => { setLocal(externalValue || '') }, [externalValue])

  return (
    <Input
      variant={variant}
      icon="search"
      value={local}
      onChange={(e) => setLocal(e.target.value)}
      placeholder={placeholder}
    />
  )
}
