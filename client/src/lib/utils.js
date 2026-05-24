import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

export function formatDate(date, options = {}) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(new Date(date))
}

export function formatTime(date) {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function formatDateTime(date) {
  return `${formatDate(date)} ${formatTime(date)}`
}

export function formatRelativeTime(date) {
  if (!date) return ''
  const now = new Date()
  const diff = now - new Date(date)
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return formatDate(date)
}

export function truncate(str, length = 50) {
  if (!str) return ''
  return str.length > length ? `${str.substring(0, length)}...` : str
}

export function pluralize(count, singular, plural) {
  return count === 1 ? singular : plural || `${singular}s`
}

export function debounce(fn, delay = 300) {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

export function getStatusColor(status) {
  const map = {
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    preparing: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    ready: 'bg-green-500/10 text-green-400 border-green-500/20',
    served: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    completed: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
    cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
    no_show: 'bg-red-500/10 text-red-400 border-red-500/20',
    seated: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    available: 'bg-green-500/10 text-green-400 border-green-500/20',
    occupied: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    reserved: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    cleaning: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    low_stock: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    optimal: 'bg-green-500/10 text-green-400 border-green-500/20',
    urgent: 'bg-red-500/15 text-red-400 border-red-500/30',
  }
  return map[status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20'
}

export function getStatusLabel(status) {
  const map = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    preparing: 'Preparing',
    ready: 'Ready',
    served: 'Served',
    completed: 'Completed',
    cancelled: 'Cancelled',
    no_show: 'No Show',
    seated: 'Seated',
    available: 'Available',
    occupied: 'Occupied',
    reserved: 'Reserved',
    cleaning: 'Cleaning',
    low_stock: 'Low Stock',
    optimal: 'Optimal',
    urgent: 'Urgent',
  }
  return map[status] || status
}

export function getRoleLabel(role) {
  const map = {
    super_admin: 'Super Admin',
    admin: 'Admin',
    manager: 'Manager',
    chef: 'Chef',
    staff: 'Staff',
    waiter: 'Waiter',
    host: 'Host',
    bartender: 'Bartender',
    cleaner: 'Cleaner',
  }
  return map[role] || role
}
