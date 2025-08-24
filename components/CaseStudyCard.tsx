import React from 'react'
import Link from 'next/link'
import { CaseStudy } from '@/lib/case-studies'
import { SkillBadge } from '@/components/SkillBadge'

interface CaseStudyCardProps {
  caseStudy: CaseStudy
  featured?: boolean
}

export function CaseStudyCard({ caseStudy, featured = false }: CaseStudyCardProps) {
  const truncateText = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  return (
    <div className={`group card-modern p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle ${
      featured ? 'border-l-4 border-l-primary-500 bg-gradient-to-br from-primary-50/50 to-accent-50/30 dark:from-primary-900/20 dark:to-accent-900/10' : ''
    }`}>
      <Link
        href={`/case-studies/${caseStudy.slug}`}
        className="block"
        aria-label={`View ${caseStudy.title} case study`}
      >
        {/* Featured Badge */}
        {featured && (
          <div className="mb-6">
            <span className="inline-flex items-center px-4 py-2 rounded-2xl text-sm font-semibold bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white shadow-glow">
              ⭐ Featured Project
            </span>
          </div>
        )}

        {/* Title and Date */}
        <div className="mb-6">
          <h3 className="font-display font-bold text-2xl lg:text-3xl mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-gradient-primary">
            {caseStudy.title}
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-base text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">{caseStudy.dateRange}</span>
            </div>
            <span className="hidden sm:block text-neutral-400">•</span>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="font-medium">{caseStudy.role}</span>
            </div>
          </div>
          {caseStudy.team && (
            <div className="flex items-center gap-2 mt-3 text-base text-neutral-500 dark:text-neutral-500">
              <svg className="w-4 h-4 text-success-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="font-medium">{caseStudy.team}</span>
            </div>
          )}
        </div>

        {/* Problem Description */}
        <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed">
          {truncateText(caseStudy.problem)}
        </p>

        {/* Technology Stack */}
        <div className="mb-6">
          <h4 className="text-base font-semibold mb-4 text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
            <svg className="w-4 h-4 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-3">
            {caseStudy.stack.slice(0, 6).map((tech, index) => (
              <SkillBadge
                key={index}
                skill={tech}
                level="secondary"
              />
            ))}
            {caseStudy.stack.length > 6 && (
              <span className="inline-flex items-center px-4 py-2 rounded-2xl text-sm font-medium bg-gradient-to-r from-neutral-100 to-neutral-200 text-neutral-600 dark:from-neutral-800 dark:to-neutral-700 dark:text-neutral-400 shadow-soft">
                +{caseStudy.stack.length - 6} more
              </span>
            )}
          </div>
        </div>

        {/* Read More Link */}
        <div className="flex items-center justify-between pt-6 border-t border-neutral-100 dark:border-neutral-700">
          <div className="flex items-center text-base font-semibold text-primary-600 dark:text-primary-400 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors">
            <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Read Full Case Study</span>
            <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </div>
          <div className="text-sm text-neutral-500 dark:text-neutral-500 font-medium">
            5 min read
          </div>
        </div>
      </Link>
    </div>
  )
}