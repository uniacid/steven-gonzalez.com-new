import React from 'react'
import Image from 'next/image'
import { CTAButton } from '@/components/CTAButton'

interface Metric {
  metric: string
  value: string
  description?: string
  icon?: string
}

interface UserFeedback {
  quote: string
  author: string
  role: string
  company: string
  avatar?: string
}

interface BeforeAfter {
  before: string
  after: string
  metric?: string
}

interface ResultsShowcaseProps {
  businessImpact?: Metric[]
  technicalAchievements?: Metric[]
  userFeedback?: UserFeedback[]
  beforeAfter?: BeforeAfter
  additionalMetrics?: Metric[]
  className?: string
}

export function ResultsShowcase({
  businessImpact = [],
  technicalAchievements = [],
  userFeedback = [],
  beforeAfter,
  additionalMetrics = [],
  className = ''
}: ResultsShowcaseProps) {
  const MetricsGrid = ({ 
    title, 
    metrics, 
    icon 
  }: { 
    title: string
    metrics: Metric[]
    icon: string 
  }) => (
    <div className="mb-12">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl flex items-center justify-center shadow-soft">
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="font-display font-bold text-2xl lg:text-3xl text-gradient-accent">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white/70 dark:bg-neutral-800/70 backdrop-blur-sm border border-white/30 dark:border-neutral-700/50 rounded-2xl p-8 text-center shadow-soft hover:shadow-soft-lg transition-all duration-300 card-hover-subtle"
          >
            {metric.icon && (
              <div className="text-4xl mb-4">{metric.icon}</div>
            )}
            <div className="font-display font-black text-3xl lg:text-4xl text-gradient-primary mb-3">
              {metric.value}
            </div>
            <div className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              {metric.metric}
            </div>
            {metric.description && (
              <div className="text-base text-neutral-600 dark:text-neutral-400">
                {metric.description}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )

  const hasAnyContent = Boolean(
    businessImpact.length > 0 || 
    technicalAchievements.length > 0 || 
    userFeedback.length > 0 || 
    beforeAfter ||
    additionalMetrics.length > 0
  )

  if (!hasAnyContent) {
    return null
  }

  return (
    <div className={`card-modern p-12 shadow-soft hover:shadow-soft-lg transition-all duration-500 ${className}`}>
      <div className="mb-12">
        <h2 className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl mb-6 text-gradient-primary">
          Results & Impact
        </h2>
        <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Measurable outcomes and business value delivered
        </p>
        <div className="h-0.5 w-16 bg-gradient-to-r from-primary-500 to-accent-500 mt-4 rounded-full shadow-glow" />
      </div>

      {/* Business Impact Metrics */}
      {businessImpact.length > 0 && (
        <MetricsGrid
          title="Business Impact"
          metrics={businessImpact}
          icon="📈"
        />
      )}

      {/* Technical Achievements */}
      {technicalAchievements.length > 0 && (
        <MetricsGrid
          title="Technical Performance"
          metrics={technicalAchievements}
          icon="⚡"
        />
      )}

      {/* Additional Metrics */}
      {additionalMetrics.length > 0 && (
        <MetricsGrid
          title="Additional Metrics"
          metrics={additionalMetrics}
          icon="📊"
        />
      )}

      {/* Before/After Comparison */}
      {beforeAfter && (
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/20 dark:to-accent-800/20 rounded-2xl flex items-center justify-center shadow-soft">
              <span className="text-2xl">🔄</span>
            </div>
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-gradient-accent">Before & After</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-red-50/80 to-red-100/50 border border-red-200/50 rounded-2xl p-8 dark:from-red-900/20 dark:to-red-800/10 dark:border-red-800/30 shadow-soft">
              <h4 className="font-display font-bold text-xl text-red-800 dark:text-red-400 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                  <span>❌</span>
                </div>
                Before
              </h4>
              <p className="text-base lg:text-lg text-red-700 dark:text-red-300 leading-relaxed">
                {beforeAfter.before}
              </p>
            </div>
            <div className="bg-gradient-to-br from-success-50/80 to-success-100/50 border border-success-200/50 rounded-2xl p-8 dark:from-success-900/20 dark:to-success-800/10 dark:border-success-800/30 shadow-soft">
              <h4 className="font-display font-bold text-xl text-success-800 dark:text-success-400 mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-success-100 dark:bg-success-900/30 rounded-xl flex items-center justify-center">
                  <span>✅</span>
                </div>
                After
              </h4>
              <p className="text-base lg:text-lg text-success-700 dark:text-success-300 leading-relaxed">
                {beforeAfter.after}
              </p>
            </div>
          </div>
          {beforeAfter.metric && (
            <div className="mt-8 text-center">
              <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-accent-100 to-accent-200 dark:from-accent-900/30 dark:to-accent-800/20 text-accent-800 dark:text-accent-300 rounded-2xl text-base font-semibold shadow-soft border border-accent-200/50 dark:border-accent-800/30">
                <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                {beforeAfter.metric}
              </span>
            </div>
          )}
        </div>
      )}

      {/* User Feedback */}
      {userFeedback.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/20 dark:to-accent-800/20 rounded-2xl flex items-center justify-center shadow-soft">
              <span className="text-2xl">💬</span>
            </div>
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-gradient-accent">Client Feedback</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {userFeedback.map((feedback, index) => (
              <div
                key={index}
                className="bg-white/70 dark:bg-neutral-800/70 backdrop-blur-sm border border-white/30 dark:border-neutral-700/50 rounded-2xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 card-hover-subtle"
              >
                <blockquote className="text-lg lg:text-xl italic text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
                  &ldquo;{feedback.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  {feedback.avatar && (
                    <Image
                      src={feedback.avatar}
                      alt={`${feedback.author} avatar`}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full border-2 border-white/50 dark:border-neutral-700/50 shadow-soft"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-lg text-neutral-900 dark:text-neutral-100">
                      {feedback.author}
                    </div>
                    <div className="text-base text-neutral-600 dark:text-neutral-400">
                      {feedback.role} at {feedback.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}