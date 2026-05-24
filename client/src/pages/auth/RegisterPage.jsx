import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store'
import { ROUTES } from '@/router/routes'
import Input from '@/components/ui/input'
import Button from '@/components/ui/button'

export default function RegisterPage() {
  const navigate = useNavigate()
  const register = useAuthStore((s) => s.register)
  const isLoading = useAuthStore((s) => s.isLoading)

  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' })
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await register(form)
      navigate(ROUTES.DASHBOARD)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="glass-panel rounded-xl p-panel-padding neumorphic-lift">
      <h2 className="font-headline text-headline-md text-on-surface text-center mb-8">
        Create Account
      </h2>

      {error && (
        <div className="bg-error-container/20 border border-error/30 text-error px-4 py-3 rounded-lg mb-6 text-body-md">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Name</label>
          <Input
            placeholder="Julian Vane"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Email</label>
          <Input
            type="email"
            placeholder="chef@michelin.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Phone</label>
          <Input
            placeholder="+1 (555) 000-0000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Password</label>
          <Input
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      <p className="text-center text-body-md text-on-surface-variant mt-6">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-primary hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  )
}
