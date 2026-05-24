import { useState } from 'react'
import { useDebounce } from '@/hooks/useDebounce'
import { useEffect } from 'react'

export default function SearchInput({ value: externalValue, onChange, placeholder = 'Search...' }) {
  const [localValue, setLocalValue] = useState(externalValue || '')
  const debouncedValue = useDebounce(localValue, 300)

  useEffect(() => {
    onChange?.(debouncedValue)
  }, [debouncedValue])

  useEffect(() => {
    setLocalValue(externalValue || '')
  }, [externalValue])

  return (
    <div className="relative">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
        search
      </span>
      <input
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-surface-container-low border border-white/10 rounded-lg py-2.5 pl-12 pr-4 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
      />
    </div>
  )
}
