import React from 'react'
import { getCaseStudies, type CaseStudy } from '@/lib/case-studies'
import { SkillBadge } from '@/components/SkillBadge'
import { CTAButton } from '@/components/CTAButton'
import Link from 'next/link'

interface RelatedStudy extends Pick<CaseStudy, 'slug' | 'title' | 'stack'> {
  similarity: string
  readTime: string
}

interface RelatedCaseStudiesProps {
  currentSlug: string
  maxRelated?: number
  className?: string
}

export function RelatedCaseStudies({
  currentSlug,
  maxRelated = 3,
  className = ''
}: RelatedCaseStudiesProps) {
  const allCaseStudies = getCaseStudies()
  
  // Filter out current case study
  const otherCaseStudies = allCaseStudies.filter(cs => cs.slug !== currentSlug)
  
  // Find current case study for similarity comparison
  const currentCaseStudy = allCaseStudies.find(cs => cs.slug === currentSlug)
  
  if (!currentCaseStudy || otherCaseStudies.length === 0) {
    return null
  }

  // Calculate similarity and prepare related studies
  const relatedStudies: RelatedStudy[] = otherCaseStudies.map(caseStudy => {
    const commonTech = caseStudy.stack.filter(tech => 
      currentCaseStudy.stack.some(currentTech => 
        currentTech.toLowerCase().includes(tech.toLowerCase()) ||
        tech.toLowerCase().includes(currentTech.toLowerCase())
      )
    )

    let similarity = 'Related project'
    let readTime = '5 min read'

    if (commonTech.length > 0) {
      similarity = `Similar tech: ${commonTech.slice(0, 2).join(', ')}`
    } else if (caseStudy.team && currentCaseStudy.team && 
               caseStudy.team.toLowerCase().includes(currentCaseStudy.team.toLowerCase().split(' ')[0])) {
      similarity = 'Similar domain'
    } else if (caseStudy.role === currentCaseStudy.role) {
      similarity = 'Similar role'
    }

    // Estimate read time based on content length (rough approximation)
    const contentLength = caseStudy.problem.length + caseStudy.title.length
    if (contentLength > 500) {
      readTime = '8 min read'
    } else if (contentLength > 300) {
      readTime = '6 min read'
    } else {
      readTime = '4 min read'
    }

    return {
      slug: caseStudy.slug,
      title: caseStudy.title,
      stack: caseStudy.stack,
      similarity,
      readTime
    }
  })

  // Sort by similarity (prioritize common tech, then featured, then chronological)
  const sortedRelated = relatedStudies
    .sort((a, b) => {
      // Prioritize tech stack similarity
      if (a.similarity.includes('Similar tech') && !b.similarity.includes('Similar tech')) {
        return -1
      }
      if (!a.similarity.includes('Similar tech') && b.similarity.includes('Similar tech')) {
        return 1
      }
      
      // Then by featured status
      const aIsFeatured = allCaseStudies.find(cs => cs.slug === a.slug)?.featured
      const bIsFeatured = allCaseStudies.find(cs => cs.slug === b.slug)?.featured
      
      if (aIsFeatured && !bIsFeatured) return -1
      if (!aIsFeatured && bIsFeatured) return 1
      
      return 0
    })
    .slice(0, maxRelated)

  if (sortedRelated.length === 0) {
    return null
  }

  return (
    <div className={`card-modern p-12 shadow-soft hover:shadow-soft-lg transition-all duration-500 ${className}`}>
      <div className="mb-12">
        <h2 className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl mb-6 text-gradient-primary">
          Related Case Studies
        </h2>
        <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Explore similar projects and technical challenges
        </p>
        <div className="h-0.5 w-16 bg-gradient-to-r from-primary-500 to-accent-500 mt-4 rounded-full shadow-glow" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedRelated.map((study) => (
          <div
            key={study.slug}
            className="card-modern p-6 shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle group"
          >
            <Link
              href={`/case-studies/${study.slug}`}
              className="block"
            >
              {/* Title */}
              <h3 className="font-display font-bold text-xl lg:text-2xl mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-tight text-gradient-primary">
                {study.title}
              </h3>
              
              {/* Similarity reason */}
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-accent-100 to-accent-200 dark:from-accent-900/30 dark:to-accent-800/20 text-accent-800 dark:text-accent-300 rounded-2xl text-sm font-semibold shadow-soft border border-accent-200/50 dark:border-accent-800/30">
                  <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  {study.similarity}
                </span>
              </div>
              
              {/* Tech stack preview */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {study.stack.slice(0, 3).map((tech, index) => (
                    <SkillBadge
                      key={index}
                      skill={tech}
                      level="secondary"
                    />
                  ))}
                  {study.stack.length > 3 && (
                    <span className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-700 text-neutral-600 dark:text-neutral-400 rounded-xl text-sm font-medium shadow-soft">
                      +{study.stack.length - 3}
                    </span>
                  )}
                </div>
              </div>
              
              {/* Read time and CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-neutral-700">
                <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-medium">{study.readTime}</span>
                </div>
                <span className="text-primary-600 dark:text-primary-400 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors font-semibold flex items-center gap-2">
                  Read Study
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* View all case studies link */}
      <div className="mt-12 text-center">
        <CTAButton
          href="/case-studies"
          variant="outline"
          size="lg"
          className="btn-secondary-modern"
        >
          <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          View all case studies
        </CTAButton>
      </div>
    </div>
  )
}