import React from 'react'

interface SkillBadgeProps {
  skill: string
  level?: 'primary' | 'secondary'
  className?: string
  'data-testid'?: string
}

export function SkillBadge({ skill, level = 'primary', className = '', 'data-testid': testId }: SkillBadgeProps) {
  const baseStyles = 'inline-flex items-center px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ease-out transform hover:scale-105 hover:shadow-soft backdrop-blur-sm'
  const levelStyles = {
    primary: 'bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white shadow-soft hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 hover:shadow-glow dark:from-primary-500 dark:via-primary-400 dark:to-primary-500 dark:hover:from-primary-600 dark:hover:via-primary-500 dark:hover:to-primary-600',
    secondary: 'bg-gradient-to-r from-neutral-100 via-white to-neutral-100 text-neutral-700 border border-neutral-200/50 shadow-soft hover:from-neutral-200 hover:via-neutral-100 hover:to-neutral-200 hover:border-neutral-300 hover:shadow-soft-lg dark:from-neutral-800 dark:via-neutral-700 dark:to-neutral-800 dark:text-neutral-300 dark:border-neutral-600/50 dark:hover:from-neutral-700 dark:hover:via-neutral-600 dark:hover:to-neutral-700'
  }

  return (
    <span 
      className={`${baseStyles} ${levelStyles[level]} ${className}`}
      data-testid={testId}
    >
      {skill}
    </span>
  )
}