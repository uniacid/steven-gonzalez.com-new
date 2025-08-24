import React from 'react'

interface CaseMetaProps {
  title: string
  dateRange: string
  role: string
  team?: string
  stack: string[]
  // Enhanced fields (optional for backward compatibility)
  teamSize?: string
  client?: string
  industry?: string
  timeline?: string
  projectType?: string
  budget?: string
  companySize?: string
}

export function CaseMeta({ 
  title, 
  dateRange, 
  role, 
  team, 
  stack,
  teamSize,
  client,
  industry,
  timeline,
  projectType,
  budget,
  companySize
}: CaseMetaProps) {
  // Determine if we have enhanced fields
  const hasEnhancedFields = Boolean(client || industry || timeline || projectType || budget || companySize)
  
  return (
    <div className="bg-muted border border-border rounded-lg p-6 mb-8">
      <h1 className="font-display font-semibold tracking-tight text-4xl mb-4">{title}</h1>
      
      <div className={`grid gap-6 text-sm ${hasEnhancedFields ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
        {/* Project Details */}
        <div>
          <h4 className="font-semibold mb-3 text-base">Project Details</h4>
          <div className="space-y-2">
            <div>
              <span className="text-muted-foreground">Duration:</span> {dateRange}
            </div>
            <div>
              <span className="text-muted-foreground">Role:</span> {role}
            </div>
            {team && (
              <div>
                <span className="text-muted-foreground">Team:</span> {team}
              </div>
            )}
            {teamSize && (
              <div>
                <span className="text-muted-foreground">Team Size:</span> {teamSize}
              </div>
            )}
            {timeline && timeline !== dateRange && (
              <div>
                <span className="text-muted-foreground">Timeline:</span> {timeline}
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Project Info (if available) */}
        {hasEnhancedFields && (
          <div>
            <h4 className="font-semibold mb-3 text-base">Project Info</h4>
            <div className="space-y-2">
              {client && (
                <div>
                  <span className="text-muted-foreground">Client:</span> {client}
                </div>
              )}
              {industry && (
                <div>
                  <span className="text-muted-foreground">Industry:</span> {industry}
                </div>
              )}
              {projectType && (
                <div>
                  <span className="text-muted-foreground">Type:</span> {projectType}
                </div>
              )}
              {companySize && (
                <div>
                  <span className="text-muted-foreground">Company:</span> {companySize}
                </div>
              )}
              {budget && (
                <div>
                  <span className="text-muted-foreground">Budget:</span> {budget}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Technology Stack */}
        <div className={hasEnhancedFields ? '' : 'md:col-span-1'}>
          <h4 className="font-semibold mb-3 text-base">Technology Stack</h4>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech, index) => (
              <span
                key={index}
                className="bg-accent px-3 py-1.5 rounded-md text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}