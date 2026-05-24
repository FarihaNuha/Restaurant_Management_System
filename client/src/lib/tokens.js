export const SPACING = {
  unit: 8,
  marginSafe: 40,
  gutter: 24,
  panelPadding: 32,
  stackGap: 16,
}

export const RADIUS = {
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  '3xl': '2rem',
  full: '9999px',
}

export const ELEVATION = {
  glass: 'backdrop-filter: blur(24px); background: rgba(20,20,20,0.6); border-top: 1px solid rgba(255,255,255,0.1); border-left: 1px solid rgba(255,255,255,0.05)',
  neumorphicLift: 'box-shadow: -5px -5px 15px rgba(255,183,125,0.05), 10px 10px 20px rgba(0,0,0,0.5)',
  neumorphicInset: 'box-shadow: inset 4px 4px 8px rgba(0,0,0,0.5), inset -4px -4px 8px rgba(255,255,255,0.02)',
  neumorphicButton: 'box-shadow: -4px -4px 12px rgba(255,183,125,0.05), 4px 4px 12px rgba(0,0,0,0.5)',
}

export const ANIMATION = {
  pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  pulseRing: 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  pulseRed: 'pulse-red 2s infinite ease-in-out',
  pulseOrange: 'pulse-orange 2s infinite',
  glow: 'drop-shadow(0 0 8px #ff8c00)',
}

export const STATUS_COLORS = {
  pending: { bg: 'rgba(234,179,8,0.1)', text: '#eab308', border: 'rgba(234,179,8,0.2)' },
  confirmed: { bg: 'rgba(59,130,246,0.1)', text: '#3b82f6', border: 'rgba(59,130,246,0.2)' },
  preparing: { bg: 'rgba(249,115,22,0.1)', text: '#f97316', border: 'rgba(249,115,22,0.2)' },
  ready: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e', border: 'rgba(34,197,94,0.2)' },
  served: { bg: 'rgba(16,185,129,0.1)', text: '#10b981', border: 'rgba(16,185,129,0.2)' },
  completed: { bg: 'rgba(107,114,128,0.1)', text: '#6b7280', border: 'rgba(107,114,128,0.2)' },
  cancelled: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444', border: 'rgba(239,68,68,0.2)' },
  no_show: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444', border: 'rgba(239,68,68,0.2)' },
  seated: { bg: 'rgba(16,185,129,0.1)', text: '#10b981', border: 'rgba(16,185,129,0.2)' },
  available: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e', border: 'rgba(34,197,94,0.2)' },
  occupied: { bg: 'rgba(249,115,22,0.1)', text: '#f97316', border: 'rgba(249,115,22,0.2)' },
  reserved: { bg: 'rgba(59,130,246,0.1)', text: '#3b82f6', border: 'rgba(59,130,246,0.2)' },
  cleaning: { bg: 'rgba(168,85,247,0.1)', text: '#a855f7', border: 'rgba(168,85,247,0.2)' },
  maintenance: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444', border: 'rgba(239,68,68,0.2)' },
  low_stock: { bg: 'rgba(251,191,36,0.1)', text: '#fbbf24', border: 'rgba(251,191,36,0.2)' },
  optimal: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e', border: 'rgba(34,197,94,0.2)' },
  urgent: { bg: 'rgba(239,68,68,0.15)', text: '#ff6b6b', border: 'rgba(239,68,68,0.3)' },
}

export const FONT_VARS = {
  headline: 'font-headline text-headline-md',
  headlineLg: 'font-headline text-headline-lg',
  display: 'font-display text-display-lg',
  body: 'font-body text-body-md',
  bodyLg: 'font-body text-body-lg',
  label: 'font-label text-label-sm',
}

export const ANIMATION_VARIANTS = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
  },
  slideUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  },
  slideDown: {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  },
  staggerContainer: {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  },
  staggerItem: {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  },
  hoverLift: {
    rest: { scale: 1, y: 0 },
    hover: { scale: 1.02, y: -2, transition: { duration: 0.2, ease: 'easeOut' } },
    tap: { scale: 0.98, transition: { duration: 0.1 } },
  },
  cardHover: {
    rest: { boxShadow: '-5px -5px 15px rgba(255,183,125,0.05), 10px 10px 20px rgba(0,0,0,0.5)' },
    hover: { boxShadow: '-5px -5px 20px rgba(255,183,125,0.08), 10px 10px 25px rgba(0,0,0,0.6)', transition: { duration: 0.3 } },
  },
  reveal: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  },
}
