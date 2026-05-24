import Badge from '@/components/ui/badge'
import { STATUS_COLORS } from '@/lib/constants'
import { ORDER_STATUS_LABELS, RESERVATION_STATUS_LABELS, TABLE_STATUS_LABELS } from '@/lib/formatters'

const labelMap = {
  ...ORDER_STATUS_LABELS,
  ...RESERVATION_STATUS_LABELS,
  ...TABLE_STATUS_LABELS,
}

export default function StatusBadge({ status, type = 'default' }) {
  return (
    <Badge className={STATUS_COLORS[status] || ''}>
      {labelMap[status] || status}
    </Badge>
  )
}
