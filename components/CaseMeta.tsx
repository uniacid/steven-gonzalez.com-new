import React from 'react'
import { SkillBadge } from '@/components/SkillBadge'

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
    <div className="card-modern p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 mb-12 bg-gradient-to-br from-primary-50/50 to-accent-50/30 dark:from-primary-900/20 dark:to-accent-900/10 border border-primary-200/50 dark:border-primary-800/30">
      <h1 className="font-display font-black tracking-tight text-4xl lg:text-5xl xl:text-6xl mb-8 text-gradient-primary">{title}</h1>
      
      <div className={`grid gap-8 ${hasEnhancedFields ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
        {/* Project Details */}
        <div className="bg-white/50 dark:bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20 dark:border-neutral-700/50 shadow-soft">
          <h4 className="font-display font-bold mb-6 text-lg text-gradient-accent flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Project Details
          </h4>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-primary-50/50 to-primary-100/30 dark:from-primary-900/10 dark:to-primary-800/10 rounded-xl">
              <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-neutral-600 dark:text-neutral-400 font-medium">Duration:</span>
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">{dateRange}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-accent-50/50 to-accent-100/30 dark:from-accent-900/10 dark:to-accent-800/10 rounded-xl">
              <svg className="w-4 h-4 text-accent-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-neutral-600 dark:text-neutral-400 font-medium">Role:</span>
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">{role}</span>
            </div>
            {team && (
              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-success-50/50 to-success-100/30 dark:from-success-900/10 dark:to-success-800/10 rounded-xl">
                <svg className="w-4 h-4 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="text-neutral-600 dark:text-neutral-400 font-medium">Team:</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">{team}</span>
              </div>
            )}
            {teamSize && (
              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-neutral-50/50 to-neutral-100/30 dark:from-neutral-800/10 dark:to-neutral-700/10 rounded-xl">
                <span className="text-neutral-600 dark:text-neutral-400 font-medium">Team Size:</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">{teamSize}</span>
              </div>
            )}
            {timeline && timeline !== dateRange && (
              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-warning-50/50 to-warning-100/30 dark:from-warning-900/10 dark:to-warning-800/10 rounded-xl">
                <span className="text-neutral-600 dark:text-neutral-400 font-medium">Timeline:</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">{timeline}</span>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Project Info (if available) */}
        {hasEnhancedFields && (
          <div className="bg-white/50 dark:bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20 dark:border-neutral-700/50 shadow-soft">
            <h4 className="font-display font-bold mb-6 text-lg text-gradient-accent flex items-center gap-2">
              <svg className="w-5 h-5 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Project Info
            </h4>
            <div className="space-y-4">
              {client && (
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-primary-50/50 to-primary-100/30 dark:from-primary-900/10 dark:to-primary-800/10 rounded-xl">
                  <span className="text-neutral-600 dark:text-neutral-400 font-medium">Client:</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{client}</span>
                </div>
              )}
              {industry && (
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-accent-50/50 to-accent-100/30 dark:from-accent-900/10 dark:to-accent-800/10 rounded-xl">
                  <span className="text-neutral-600 dark:text-neutral-400 font-medium">Industry:</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{industry}</span>
                </div>
              )}
              {projectType && (
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-success-50/50 to-success-100/30 dark:from-success-900/10 dark:to-success-800/10 rounded-xl">
                  <span className="text-neutral-600 dark:text-neutral-400 font-medium">Type:</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{projectType}</span>
                </div>
              )}
              {companySize && (
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-warning-50/50 to-warning-100/30 dark:from-warning-900/10 dark:to-warning-800/10 rounded-xl">
                  <span className="text-neutral-600 dark:text-neutral-400 font-medium">Company:</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{companySize}</span>
                </div>
              )}
              {budget && (
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-neutral-50/50 to-neutral-100/30 dark:from-neutral-800/10 dark:to-neutral-700/10 rounded-xl">
                  <span className="text-neutral-600 dark:text-neutral-400 font-medium">Budget:</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{budget}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Technology Stack */}
        <div className={`bg-white/50 dark:bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20 dark:border-neutral-700/50 shadow-soft ${hasEnhancedFields ? '' : 'md:col-span-1'}`}>
          <h4 className="font-display font-bold mb-6 text-lg text-gradient-accent flex items-center gap-2">
            <svg className="w-5 h-5 text-success-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-3">
            {stack.map((tech, index) => (
              <SkillBadge
                key={index}
                skill={tech}
                level="secondary"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}