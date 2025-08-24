import React from 'react'
import { notFound } from 'next/navigation'
import { getCaseStudies } from '@/lib/case-studies'
import { 
  generateCaseStudyMetadata, 
  generateArticleStructuredData, 
  generateBreadcrumbStructuredData,
  generatePersonStructuredData 
} from '@/lib/metadata'

export function generateCaseStudyPageMetadata(slug: string) {
  const caseStudy = getCaseStudies().find(cs => cs.slug === slug)
  
  if (!caseStudy) {
    return {
      title: 'Case Study Not Found | Steven Gonzalez',
      description: 'The requested case study could not be found.',
    }
  }

  return generateCaseStudyMetadata(caseStudy)
}

export function CaseStudyStructuredData({ slug }: { slug: string }) {
  const caseStudy = getCaseStudies().find(cs => cs.slug === slug)
  
  if (!caseStudy) {
    return null
  }

  const articleData = generateArticleStructuredData(caseStudy)
  const breadcrumbData = generateBreadcrumbStructuredData(caseStudy)
  const personData = generatePersonStructuredData()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
      />
    </>
  )
}

// Helper function to validate case study exists
export function validateCaseStudySlug(slug: string) {
  const caseStudy = getCaseStudies().find(cs => cs.slug === slug)
  if (!caseStudy) {
    notFound()
  }
  return caseStudy
}