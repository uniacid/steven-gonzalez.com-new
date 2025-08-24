import React from 'react'
import { CTAButton } from '@/components/CTAButton'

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
    <div className={`card-modern p-12 shadow-soft hover:shadow-soft-lg transition-all duration-500 mb-16 bg-gradient-to-br from-primary-50/80 to-accent-50/80 dark:from-primary-900/20 dark:to-accent-900/20 border border-primary-200/50 dark:border-primary-800/30 ${className}`}>
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-6">
          <h1 className="font-display font-black tracking-tight text-4xl lg:text-5xl xl:text-6xl text-gradient-primary flex-1">
            {title}
          </h1>
          <span 
            className={`inline-flex items-center px-6 py-3 rounded-2xl text-base font-semibold border shadow-soft ${getStatusColor(status)}`}
          >
            <div className="w-2 h-2 rounded-full bg-current mr-3 animate-pulse-gentle" />
            {status}
          </span>
        </div>
        
        {subtitle && (
          <p className="text-xl lg:text-2xl text-neutral-600 dark:text-neutral-400 mb-6 font-medium">
            {subtitle}
          </p>
        )}
        
        <p className="text-lg lg:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-5xl">
          {description}
        </p>
      </div>

      {/* Key Metrics */}
      {keyMetrics.length > 0 && (
        <div className="mb-8">
          <h3 className="font-display font-bold text-2xl lg:text-3xl mb-8 text-gradient-accent flex items-center gap-3">
            <svg className="w-6 h-6 text-success-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Key Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {keyMetrics.map((metric, index) => (
              <div
                key={index}
                className="bg-white/70 dark:bg-neutral-800/70 backdrop-blur-sm border border-white/30 dark:border-neutral-700/50 rounded-2xl p-6 text-center shadow-soft hover:shadow-soft-lg transition-all duration-300 card-hover-subtle"
              >
                <div className="text-4xl mb-4">{metric.icon}</div>
                <div className="font-display font-black text-3xl lg:text-4xl text-gradient-primary mb-2">
                  {metric.value}
                </div>
                <div className="text-base font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  {metric.label}
                </div>
                {metric.description && (
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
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
        <div className="flex flex-wrap gap-6">
          {liveUrl && (
            <CTAButton
              href={liveUrl}
              external
              variant="primary"
              size="lg"
              className="btn-primary-modern"
            >
              <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Live Project
            </CTAButton>
          )}
          
          {repositoryUrl && (
            <CTAButton
              href={repositoryUrl}
              external
              variant="outline"
              size="lg"
              className="btn-secondary-modern"
            >
              <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-5l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              View Repository
            </CTAButton>
          )}
        </div>
      )}
    </div>
  )
}