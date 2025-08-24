import React from 'react'
import Link from 'next/link'
import { CaseStudy } from '@/lib/case-studies'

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
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className={`group block bg-card border border-border rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 ${
        featured ? 'ring-2 ring-primary/10 bg-gradient-to-br from-primary/5 to-transparent' : ''
      }`}
      aria-label={`View ${caseStudy.title} case study`}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="mb-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary text-primary-foreground">
            Featured
          </span>
        </div>
      )}

      {/* Title and Date */}
      <div className="mb-3">
        <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
          {caseStudy.title}
        </h3>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{caseStudy.dateRange}</span>
          <span>•</span>
          <span>{caseStudy.role}</span>
        </div>
        {caseStudy.team && (
          <p className="text-sm text-muted-foreground mt-1">
            {caseStudy.team}
          </p>
        )}
      </div>

      {/* Problem Description */}
      <p className="text-muted-foreground mb-4 leading-relaxed">
        {truncateText(caseStudy.problem)}
      </p>

      {/* Technology Stack */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2 text-muted-foreground">Technologies</h4>
        <div className="flex flex-wrap gap-2">
          {caseStudy.stack.slice(0, 6).map((tech, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-accent text-accent-foreground"
            >
              {tech}
            </span>
          ))}
          {caseStudy.stack.length > 6 && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
              +{caseStudy.stack.length - 6} more
            </span>
          )}
        </div>
      </div>

      {/* Read More Link */}
      <div className="flex items-center text-sm font-medium text-primary group-hover:text-primary/80 transition-colors">
        <span>Read case study</span>
        <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-200">
          →
        </span>
      </div>
    </Link>
  )
}