import { cn } from '@/lib/utils'

export default function Container({ className, children, ...props }) {
  return (
    <div className={cn('max-w-7xl mx-auto px-margin-safe', className)} {...props}>
      {children}
    </div>
  )
}
