import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'
import AuthLayout from '@/components/layout/AuthLayout'
import DashboardLayout from '@/components/layout/DashboardLayout'
import ProtectedRoute from '@/components/shared/ProtectedRoute'
import { ROUTES } from './routes'

import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import DashboardPage from '@/pages/dashboard/DashboardPage'
import MenuPage from '@/pages/dashboard/MenuPage'
import OrdersPage from '@/pages/dashboard/OrdersPage'
import ReservationsPage from '@/pages/dashboard/ReservationsPage'
import KitchenPage from '@/pages/kitchen/KitchenPage'
import InventoryPage from '@/pages/dashboard/InventoryPage'
import StaffPage from '@/pages/dashboard/StaffPage'
import SettingsPage from '@/pages/dashboard/SettingsPage'
import LandingPage from '@/pages/landing/LandingPage'
import POSPage from '@/pages/pos/POSPage'

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: ROUTES.HOME, element: <LandingPage /> },
      {
        path: '/auth',
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'register', element: <RegisterPage /> },
        ],
      },
      {
        path: '/dashboard',
        element: (
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'menu', element: <MenuPage /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'reservations', element: <ReservationsPage /> },
          { path: 'kitchen', element: <KitchenPage /> },
          { path: 'inventory', element: <InventoryPage /> },
          { path: 'staff', element: <StaffPage /> },
          { path: 'settings', element: <SettingsPage /> },
        ],
      },
      {
        path: '/pos',
        element: (
          <ProtectedRoute>
            <POSPage />
          </ProtectedRoute>
        ),
      },
      { path: '*', element: <Navigate to={ROUTES.HOME} replace /> },
    ],
  },
])

export default router
