import React from 'react'
import { SkillBadge } from '@/components/SkillBadge'

interface TechnicalDetailsProps {
  architecture?: string
  database?: string
  infrastructure?: string
  integrations?: string[]
  performanceOptimizations?: string[]
  securityMeasures?: string[]
  testingStrategy?: string
  deploymentProcess?: string
  challenges?: string[]
  solutions?: string[]
  className?: string
}

export function TechnicalDetails({
  architecture,
  database,
  infrastructure,
  integrations = [],
  performanceOptimizations = [],
  securityMeasures = [],
  testingStrategy,
  deploymentProcess,
  challenges = [],
  solutions = [],
  className = ''
}: TechnicalDetailsProps) {
  const TechnicalSection = ({ 
    title, 
    content, 
    items = [], 
    icon 
  }: { 
    title: string
    content?: string
    items?: string[]
    icon: string 
  }) => (
    <div className="mb-10">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/20 dark:to-primary-800/20 rounded-xl flex items-center justify-center shadow-soft">
          <span className="text-xl">{icon}</span>
        </div>
        <h3 className="font-display font-bold text-xl lg:text-2xl text-gradient-accent">{title}</h3>
      </div>
      
      {content && (
        <p className="text-base lg:text-lg text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
          {content}
        </p>
      )}
      
      {items.length > 0 && (
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3 text-base text-neutral-700 dark:text-neutral-300">
              <span className="w-2 h-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mt-2.5 flex-shrink-0 shadow-glow" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )

  const hasAnyContent = Boolean(
    architecture || database || infrastructure || 
    integrations.length > 0 || performanceOptimizations.length > 0 || 
    securityMeasures.length > 0 || testingStrategy || deploymentProcess ||
    challenges.length > 0 || solutions.length > 0
  )

  if (!hasAnyContent) {
    return null
  }

  return (
    <div className={`card-modern p-12 shadow-soft hover:shadow-soft-lg transition-all duration-500 ${className}`}>
      <div className="mb-12">
        <h2 className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl mb-6 text-gradient-primary">
          Technical Implementation
        </h2>
        <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Architecture decisions, technical challenges, and implementation details
        </p>
        <div className="h-0.5 w-16 bg-gradient-to-r from-primary-500 to-accent-500 mt-4 rounded-full shadow-glow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column */}
        <div>
          {architecture && (
            <TechnicalSection
              title="Architecture"
              content={architecture}
              icon="🏗️"
            />
          )}

          {database && (
            <TechnicalSection
              title="Database & Storage"
              content={database}
              icon="💾"
            />
          )}

          {infrastructure && (
            <TechnicalSection
              title="Infrastructure"
              content={infrastructure}
              icon="☁️"
            />
          )}

          {integrations.length > 0 && (
            <TechnicalSection
              title="Third-party Integrations"
              items={integrations}
              icon="🔌"
            />
          )}

          {testingStrategy && (
            <TechnicalSection
              title="Testing Strategy"
              content={testingStrategy}
              icon="🧪"
            />
          )}
        </div>

        {/* Right Column */}
        <div>
          {performanceOptimizations.length > 0 && (
            <TechnicalSection
              title="Performance Optimizations"
              items={performanceOptimizations}
              icon="⚡"
            />
          )}

          {securityMeasures.length > 0 && (
            <TechnicalSection
              title="Security Measures"
              items={securityMeasures}
              icon="🔒"
            />
          )}

          {deploymentProcess && (
            <TechnicalSection
              title="Deployment Process"
              content={deploymentProcess}
              icon="🚀"
            />
          )}

          {challenges.length > 0 && (
            <TechnicalSection
              title="Technical Challenges"
              items={challenges}
              icon="⚠️"
            />
          )}

          {solutions.length > 0 && (
            <TechnicalSection
              title="Solutions & Innovations"
              items={solutions}
              icon="💡"
            />
          )}
        </div>
      </div>
    </div>
  )
}