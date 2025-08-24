import React from 'react'

interface CaseMetaProps {
  title: string
  dateRange: string
  role: string
  team?: string
  stack: string[]
}

export function CaseMeta({ title, dateRange, role, team, stack }: CaseMetaProps) {
  return (
    <div className="bg-muted border border-border rounded-lg p-6 mb-8">
      <h1 className="font-display font-semibold tracking-tight text-4xl mb-4">{title}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <h4 className="font-semibold mb-2">Project Details</h4>
          <div className="space-y-1">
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
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Technology Stack</h4>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech, index) => (
              <span
                key={index}
                className="bg-accent px-2 py-1 rounded text-xs font-medium"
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