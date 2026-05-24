import { motion } from 'framer-motion'
import { useStaff } from '@/hooks'
import PageHeader from '@/components/layout/page-header'
import { EmployeeCard, StatCardsGrid } from '@/components/cards'
import { Button } from '@/components/ui'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { SearchInput } from '@/components/forms'
import { FAB } from '@/components/feedback'
import { useState } from 'react'

export default function StaffPage() {
  const [search, setSearch] = useState('')
  const { data, isLoading } = useStaff({ limit: 50 })

  if (isLoading) return <PageLoader />

  const staff = data?.staff || []

  const filtered = search
    ? staff.filter(s => s.name?.toLowerCase().includes(search.toLowerCase()) || s.position?.toLowerCase().includes(search.toLowerCase()))
    : staff

  const stats = [
    { label: 'Total Staff', value: staff.length, icon: 'group' },
    { label: 'Active', value: staff.filter(s => s.isActive).length, icon: 'verified', color: 'success' },
    { label: 'Avg Efficiency', value: '94%', icon: 'trending_up', color: 'primary' },
    { label: 'Labor Cost', value: staff.reduce((s, m) => s + (m.hourlyRate || 0), 0), format: (v) => `$${v}/hr`, icon: 'payments' },
  ]

  return (
    <motion.div
      className="space-y-gutter"
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
    >
      <PageHeader
        title="Staff Registry"
        description="Manage your team"
        action={<Button icon="add" variant="primary">Add Staff</Button>}
      />

      <StatCardsGrid stats={stats} columns={4} />

      <div className="flex items-center justify-between">
        <SearchInput value={search} onChange={setSearch} placeholder="Search staff..." />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((member) => (
          <EmployeeCard key={member._id} {...member} />
        ))}
      </div>

      <FAB icon="person_add" />
    </motion.div>
  )
}
