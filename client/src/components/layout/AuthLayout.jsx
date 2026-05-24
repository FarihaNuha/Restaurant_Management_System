import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-transparent to-surface/50" />
      <div className="relative z-10 w-full max-w-md px-6">
        <div className="text-center mb-10">
          <h1 className="font-headline text-headline-lg text-primary font-black tracking-tighter">
            Epicure RMS
          </h1>
          <p className="text-on-surface-variant font-body text-body-md mt-2">
            Michelin Edition
          </p>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
