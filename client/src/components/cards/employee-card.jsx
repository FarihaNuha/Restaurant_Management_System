import { motion } from 'framer-motion'
import GlassCard from './glass-card'
import Avatar from '@/components/ui/avatar'
import Badge from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export default function EmployeeCard({
  name,
  position,
  role,
  department,
  avatar,
  email,
  phone,
  isActive,
  employeeId,
  hourlyRate,
  onClick,
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 }
      }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard padding="medium" onClick={onClick}>
        <div className="relative flex items-start gap-4">
          <Avatar
            src={avatar}
            name={name}
            size="xl"
            bordered
            status={isActive ? 'online' : 'offline'}
            className="rounded-lg"
          />
          <div className="flex-1 min-w-0 pt-1">
            <h3 className="font-headline text-[18px] text-on-surface truncate">{name}</h3>
            <p className="text-on-surface-variant text-body-md">{position || role}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant={
                role === 'chef' || role === 'manager' ? 'primary' :
                role === 'waiter' ? 'info' :
                role === 'bartender' ? 'warning' : 'default'
              }>
                {role}
              </Badge>
              {!isActive && <Badge variant="danger">Inactive</Badge>}
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
          {department && (
            <div>
              <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">Dept</span>
              <p className="text-on-surface text-body-md">{department}</p>
            </div>
          )}
          {employeeId && (
            <div>
              <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">ID</span>
              <p className="text-on-surface text-body-md font-label">{employeeId}</p>
            </div>
          )}
          {hourlyRate > 0 && (
            <div>
              <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">Rate</span>
              <p className="text-on-surface text-body-md">${hourlyRate}/hr</p>
            </div>
          )}
          {email && (
            <div className="truncate">
              <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">Email</span>
              <p className="text-on-surface text-body-md truncate">{email}</p>
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  )
}
