export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',

  DASHBOARD: '/dashboard',
  MENU: '/dashboard/menu',
  ORDERS: '/dashboard/orders',
  ORDER_DETAIL: (id) => `/dashboard/orders/${id}`,
  RESERVATIONS: '/dashboard/reservations',
  RESERVATION_DETAIL: (id) => `/dashboard/reservations/${id}`,
  KITCHEN: '/dashboard/kitchen',
  INVENTORY: '/dashboard/inventory',
  STAFF: '/dashboard/staff',
  STAFF_DETAIL: (id) => `/dashboard/staff/${id}`,
  SETTINGS: '/dashboard/settings',

  POS: '/pos',
  LOGOUT: '/auth/logout',
}

export const ROUTE_GROUPS = {
  AUTH: ['/auth/login', '/auth/register', '/auth/forgot-password'],
  DASHBOARD: [
    '/dashboard',
    '/dashboard/menu',
    '/dashboard/orders',
    '/dashboard/reservations',
    '/dashboard/kitchen',
    '/dashboard/inventory',
    '/dashboard/staff',
    '/dashboard/settings',
  ],
}
