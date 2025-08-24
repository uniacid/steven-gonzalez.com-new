import React from 'react'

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
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">{icon}</span>
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
      
      {content && (
        <p className="text-muted-foreground mb-3 leading-relaxed">
          {content}
        </p>
      )}
      
      {items.length > 0 && (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-muted-foreground">
              <span className="text-primary mt-1 font-bold">•</span>
              <span>{item}</span>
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
    <div className={`bg-card border border-border rounded-xl p-8 ${className}`}>
      <div className="mb-8">
        <h2 className="font-display font-semibold text-3xl mb-2">
          Technical Implementation
        </h2>
        <p className="text-muted-foreground">
          Architecture decisions, technical challenges, and implementation details
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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