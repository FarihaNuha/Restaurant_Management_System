export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  OWNER: 'owner',
  ADMIN: 'admin',
  MANAGER: 'manager',
  CHEF: 'chef',
  CASHIER: 'cashier',
  WAITER: 'waiter',
  STAFF: 'staff',
};

export const ROLE_HIERARCHY = {
  super_admin: 0,
  owner: 1,
  admin: 2,
  manager: 3,
  chef: 4,
  cashier: 4,
  waiter: 5,
  staff: 5,
};

export const ROLE_PERMISSIONS = {
  super_admin: ['*'],
  owner: ['dashboard', 'menu:manage', 'orders:all', 'reservations:all', 'staff:manage', 'inventory:manage', 'settings:all', 'reports:all', 'pos:all'],
  admin: ['dashboard', 'menu:manage', 'orders:all', 'reservations:all', 'staff:view', 'inventory:manage', 'settings:view', 'reports:view', 'pos:all'],
  manager: ['dashboard', 'menu:manage', 'orders:all', 'reservations:all', 'staff:view', 'inventory:view', 'settings:view', 'reports:view', 'pos:all'],
  chef: ['dashboard', 'menu:view', 'orders:kitchen', 'inventory:view'],
  cashier: ['dashboard', 'orders:process', 'pos:all'],
  waiter: ['dashboard', 'orders:create', 'reservations:create', 'pos:order'],
  staff: ['dashboard', 'menu:view'],
};

export const OTP_LENGTH = 6;
export const OTP_EXPIRY_MINUTES = 10;

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  SERVED: 'served',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
};

export const RESERVATION_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SEATED: 'seated',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show',
};

export const TABLE_STATUS = {
  AVAILABLE: 'available',
  RESERVED: 'reserved',
  OCCUPIED: 'occupied',
  CLEANING: 'cleaning',
  MAINTENANCE: 'maintenance',
};

export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  UPI: 'upi',
  SPLIT: 'split',
};

export const INVENTORY_UNITS = {
  KG: 'kg',
  G: 'g',
  L: 'l',
  ML: 'ml',
  PCS: 'pcs',
  BOX: 'box',
  BAG: 'bag',
  CASE: 'case',
};

export const SOCKET_EVENTS = {
  ORDER_NEW: 'order:new',
  ORDER_UPDATE: 'order:update',
  ORDER_STATUS: 'order:status',
  KDS_UPDATE: 'kds:update',
  RESERVATION_UPDATE: 'reservation:update',
  INVENTORY_ALERT: 'inventory:alert',
  NOTIFICATION: 'notification',
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY: 429,
  INTERNAL: 500,
};
