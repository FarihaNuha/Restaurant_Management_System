import { useStaff } from '@/hooks'
import PageHeader from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PageLoader } from '@/components/shared/LoadingSpinner'

export default function StaffPage() {
  const { data, isLoading } = useStaff({ limit: 50 })

  if (isLoading) return <PageLoader />

  return (
    <div className="space-y-gutter">
      <PageHeader
        title="Staff Registry"
        description="Manage your team"
        action={<Button>Add Staff</Button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {data?.staff?.map((member) => (
          <Card key={member._id}>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full border-2 border-primary overflow-hidden bg-surface-container-high flex items-center justify-center flex-shrink-0">
                {member.avatar ? (
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="material-symbols-outlined text-primary">person</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-headline text-[18px] text-on-surface truncate">{member.name}</h3>
                <p className="text-on-surface-variant text-label-sm">{member.position}</p>
              </div>
              <Badge>{member.role}</Badge>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
              <div>
                <p className="text-on-surface-variant text-label-sm uppercase">Department</p>
                <p className="text-on-surface text-body-md">{member.department || 'N/A'}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-label-sm uppercase">Status</p>
                <p className={member.isActive ? 'text-green-400' : 'text-red-400'}>
                  {member.isActive ? 'Active' : 'Inactive'}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
