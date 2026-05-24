import { formatCurrency, formatDate, formatTime } from './utils'

export const ORDER_STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready: 'Ready',
  served: 'Served',
  cancelled: 'Cancelled',
  completed: 'Completed',
}

export const RESERVATION_STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  seated: 'Seated',
  completed: 'Completed',
  cancelled: 'Cancelled',
  no_show: 'No Show',
}

export const TABLE_STATUS_LABELS = {
  available: 'Available',
  reserved: 'Reserved',
  occupied: 'Occupied',
  cleaning: 'Cleaning',
  maintenance: 'Maintenance',
}

export const ROLE_LABELS = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  manager: 'Manager',
  chef: 'Chef',
  staff: 'Staff',
  waiter: 'Waiter',
}

export const PAYMENT_LABELS = {
  cash: 'Cash',
  card: 'Card',
  upi: 'UPI',
  split: 'Split',
}

export function formatOrderSummary(order) {
  return `#${order.orderNumber} - ${formatCurrency(order.total)} - ${ORDER_STATUS_LABELS[order.status] || order.status}`
}

export function formatReservationSummary(reservation) {
  return `${reservation.customer.name} - ${formatDate(reservation.date)} at ${reservation.time} - ${reservation.guestCount} guests`
}

export function formatStaffName(staff) {
  return `${staff.name}${staff.position ? ` (${staff.position})` : ''}`
}
