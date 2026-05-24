export default function EmptyState({ icon = 'inbox', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="material-symbols-outlined text-6xl text-on-surface-variant/30 mb-4">
        {icon}
      </span>
      {title && (
        <h3 className="font-headline text-headline-md text-on-surface mb-2">{title}</h3>
      )}
      {description && (
        <p className="text-on-surface-variant text-body-md max-w-sm">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
