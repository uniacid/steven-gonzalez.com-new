import React from 'react'
import Image from 'next/image'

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
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">{icon}</span>
        <h3 className="font-semibold text-xl">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-primary/5 to-accent/5 border border-border rounded-lg p-6 text-center"
          >
            {metric.icon && (
              <div className="text-3xl mb-3">{metric.icon}</div>
            )}
            <div className="font-bold text-3xl text-primary mb-2">
              {metric.value}
            </div>
            <div className="font-semibold text-foreground mb-2">
              {metric.metric}
            </div>
            {metric.description && (
              <div className="text-sm text-muted-foreground">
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
    <div className={`bg-card border border-border rounded-xl p-8 ${className}`}>
      <div className="mb-8">
        <h2 className="font-display font-semibold text-3xl mb-2">
          Results & Impact
        </h2>
        <p className="text-muted-foreground">
          Measurable outcomes and business value delivered
        </p>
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
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">🔄</span>
            <h3 className="font-semibold text-xl">Before & After</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 dark:bg-red-900/10 dark:border-red-800">
              <h4 className="font-semibold text-red-800 dark:text-red-400 mb-3 flex items-center gap-2">
                <span>❌</span> Before
              </h4>
              <p className="text-red-700 dark:text-red-300">
                {beforeAfter.before}
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 dark:bg-green-900/10 dark:border-green-800">
              <h4 className="font-semibold text-green-800 dark:text-green-400 mb-3 flex items-center gap-2">
                <span>✅</span> After
              </h4>
              <p className="text-green-700 dark:text-green-300">
                {beforeAfter.after}
              </p>
            </div>
          </div>
          {beforeAfter.metric && (
            <div className="mt-4 text-center">
              <span className="inline-flex items-center px-4 py-2 bg-accent rounded-full text-sm font-medium">
                💡 {beforeAfter.metric}
              </span>
            </div>
          )}
        </div>
      )}

      {/* User Feedback */}
      {userFeedback.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">💬</span>
            <h3 className="font-semibold text-xl">Client Feedback</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {userFeedback.map((feedback, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-accent/20 to-transparent border border-border rounded-lg p-6"
              >
                <blockquote className="text-lg italic text-muted-foreground mb-4">
                  &ldquo;{feedback.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  {feedback.avatar && (
                    <Image
                      src={feedback.avatar}
                      alt={`${feedback.author} avatar`}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-foreground">
                      {feedback.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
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