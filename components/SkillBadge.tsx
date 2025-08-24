interface SkillBadgeProps {
  skill: string
  level?: 'primary' | 'secondary'
  className?: string
}

export function SkillBadge({ skill, level = 'primary', className = '' }: SkillBadgeProps) {
  const baseStyles = 'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium'
  const levelStyles = {
    primary: 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900',
    secondary: 'bg-gray-100 text-gray-700 border border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600'
  }

  return (
    <span className={`${baseStyles} ${levelStyles[level]} ${className}`}>
      {skill}
    </span>
  )
}