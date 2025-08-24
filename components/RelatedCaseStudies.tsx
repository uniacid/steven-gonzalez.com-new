import React from 'react'
import Link from 'next/link'
import { getCaseStudies, type CaseStudy } from '@/lib/case-studies'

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
    <div className={`bg-card border border-border rounded-xl p-8 ${className}`}>
      <div className="mb-6">
        <h2 className="font-display font-semibold text-2xl mb-2">
          Related Case Studies
        </h2>
        <p className="text-muted-foreground">
          Explore similar projects and technical challenges
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedRelated.map((study) => (
          <Link
            key={study.slug}
            href={`/case-studies/${study.slug}`}
            className="group block bg-background border border-border rounded-lg p-6 transition-all duration-300 hover:shadow-md hover:border-primary/20 hover:-translate-y-1"
          >
            {/* Title */}
            <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors leading-tight">
              {study.title}
            </h3>
            
            {/* Similarity reason */}
            <div className="mb-4">
              <span className="inline-flex items-center px-2.5 py-1 bg-accent text-accent-foreground rounded-md text-sm font-medium">
                {study.similarity}
              </span>
            </div>
            
            {/* Tech stack preview */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-1.5">
                {study.stack.slice(0, 3).map((tech, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
                {study.stack.length > 3 && (
                  <span className="inline-flex items-center px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs">
                    +{study.stack.length - 3}
                  </span>
                )}
              </div>
            </div>
            
            {/* Read time and CTA */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {study.readTime}
              </span>
              <span className="text-primary group-hover:text-primary/80 transition-colors font-medium">
                Read more →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* View all case studies link */}
      <div className="mt-8 text-center">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
        >
          View all case studies
          <span className="transform group-hover:translate-x-1 transition-transform duration-200">
            →
          </span>
        </Link>
      </div>
    </div>
  )
}