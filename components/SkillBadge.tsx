import React from 'react'

interface SkillBadgeProps {
  skill: string
  level?: 'primary' | 'secondary'
  className?: string
  'data-testid'?: string
}

export function SkillBadge({ skill, level = 'primary', className = '', 'data-testid': testId }: SkillBadgeProps) {
  const baseStyles = 'inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ease-out transform hover:scale-105 hover:shadow-md'
  const levelStyles = {
    primary: 'bg-primary-600 text-white shadow-sm hover:bg-primary-700 hover:shadow-primary-500/25 dark:bg-primary-500 dark:hover:bg-primary-400',
    secondary: 'bg-gray-100 text-gray-700 border border-gray-200 shadow-sm hover:bg-gray-200 hover:border-gray-300 hover:shadow-gray-300/25 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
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