export default function PageHeader({ title, description, action }) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="font-headline text-headline-lg text-on-surface tracking-tight">{title}</h1>
        {description && (
          <p className="text-on-surface-variant font-body text-body-md mt-1">{description}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
