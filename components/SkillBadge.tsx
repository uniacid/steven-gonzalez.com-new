interface SkillBadgeProps {
  skill: string
  level?: 'primary' | 'secondary'
  className?: string
}

export function SkillBadge({ skill, level = 'primary', className = '' }: SkillBadgeProps) {
  const baseStyles = 'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium'
  const levelStyles = {
    primary: 'bg-foreground text-background',
    secondary: 'bg-muted text-muted-foreground border border-border'
  }

  return (
    <span className={`${baseStyles} ${levelStyles[level]} ${className}`}>
      {skill}
    </span>
  )
}