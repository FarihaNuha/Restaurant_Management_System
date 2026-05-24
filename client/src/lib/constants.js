export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MANAGER: 'manager',
  CHEF: 'chef',
  STAFF: 'staff',
  WAITER: 'waiter',
}

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  SERVED: 'served',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
}

export const RESERVATION_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SEATED: 'seated',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show',
}

export const TABLE_STATUS = {
  AVAILABLE: 'available',
  RESERVED: 'reserved',
  OCCUPIED: 'occupied',
  CLEANING: 'cleaning',
  MAINTENANCE: 'maintenance',
}

export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  UPI: 'upi',
  SPLIT: 'split',
}

export const SOCKET_EVENTS = {
  ORDER_NEW: 'order:new',
  ORDER_UPDATE: 'order:update',
  ORDER_STATUS: 'order:status',
  KDS_UPDATE: 'kds:update',
  RESERVATION_UPDATE: 'reservation:update',
  INVENTORY_ALERT: 'inventory:alert',
  NOTIFICATION: 'notification',
}

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
}

export const STATUS_COLORS = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  confirmed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  preparing: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  ready: 'bg-green-500/20 text-green-400 border-green-500/30',
  served: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  completed: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
  available: 'bg-green-500/20 text-green-400 border-green-500/30',
  occupied: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  reserved: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  cleaning: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  no_show: 'bg-red-500/20 text-red-400 border-red-500/30',
  seated: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
}
