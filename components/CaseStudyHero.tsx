import React from 'react'
import Link from 'next/link'

interface KeyMetric {
  label: string
  value: string
  icon: string
  description?: string
}

interface CaseStudyHeroProps {
  title: string
  subtitle?: string
  description: string
  keyMetrics?: KeyMetric[]
  status?: 'Production' | 'Development' | 'Archived' | 'Maintenance'
  liveUrl?: string
  repositoryUrl?: string
  className?: string
}

export function CaseStudyHero({
  title,
  subtitle,
  description,
  keyMetrics = [],
  status = 'Production',
  liveUrl,
  repositoryUrl,
  className = ''
}: CaseStudyHeroProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Production':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800'
      case 'Development': 
        return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800'
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800'
      case 'Archived':
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700'
    }
  }

  return (
    <div className={`bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border border-border/50 rounded-2xl p-8 mb-8 ${className}`}>
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <h1 className="font-display font-bold tracking-tight text-4xl lg:text-5xl">
            {title}
          </h1>
          <span 
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(status)}`}
          >
            {status}
          </span>
        </div>
        
        {subtitle && (
          <p className="text-xl text-muted-foreground mb-4 font-medium">
            {subtitle}
          </p>
        )}
        
        <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl">
          {description}
        </p>
      </div>

      {/* Key Metrics */}
      {keyMetrics.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-lg mb-4">Key Results</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {keyMetrics.map((metric, index) => (
              <div
                key={index}
                className="bg-background/50 border border-border rounded-lg p-4 text-center backdrop-blur-sm"
              >
                <div className="text-2xl mb-2">{metric.icon}</div>
                <div className="font-bold text-2xl text-primary mb-1">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-foreground mb-1">
                  {metric.label}
                </div>
                {metric.description && (
                  <div className="text-xs text-muted-foreground">
                    {metric.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Links */}
      {(liveUrl || repositoryUrl) && (
        <div className="flex flex-wrap gap-4">
          {liveUrl && (
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              <span>🚀</span>
              View Live Project
              <span className="text-sm opacity-75">↗</span>
            </Link>
          )}
          
          {repositoryUrl && (
            <Link
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              <span>📁</span>
              View Repository
              <span className="text-sm opacity-75">↗</span>
            </Link>
          )}
        </div>
      )}
    </div>
  )
}