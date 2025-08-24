import React from 'react'
import type { Metadata } from 'next'
import { getCaseStudies, getFeaturedCaseStudies } from '@/lib/case-studies'
import { CaseStudyCard } from '@/components/CaseStudyCard'
import { CaseStudiesSearch } from '@/components/CaseStudiesSearch'
import { generateCaseStudiesIndexMetadata, generateWebsiteStructuredData } from '@/lib/metadata'
import Link from 'next/link'

export default function CaseStudiesPage() {
  const allCaseStudies = getCaseStudies()
  const featuredCaseStudies = getFeaturedCaseStudies()

  // Enhanced structured data
  const websiteData = generateWebsiteStructuredData()
  const collectionData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Case Studies',
    description: 'Real-world engineering solutions and technical leadership experience from Steven Gonzalez',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://steven-gonzalez.com'}/case-studies`,
    author: {
      '@type': 'Person',
      name: 'Steven Gonzalez',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://steven-gonzalez.com'
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: allCaseStudies.length,
      itemListElement: allCaseStudies.map((caseStudy, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Article',
          name: caseStudy.title,
          description: caseStudy.problem,
          url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://steven-gonzalez.com'}/case-studies/${caseStudy.slug}`,
          datePublished: `${caseStudy.dateRange.split('–')[0]}-01-01`,
          keywords: caseStudy.stack.join(', '),
          author: {
            '@type': 'Person',
            name: 'Steven Gonzalez',
            jobTitle: caseStudy.role
          }
        }
      }))
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: process.env.NEXT_PUBLIC_SITE_URL || 'https://steven-gonzalez.com'
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Case Studies',
          item: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://steven-gonzalez.com'}/case-studies`
        }
      ]
    }
  }

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionData) }}
      />

      <div className="py-12">
        <div className="max-w-7xl mx-auto px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="font-display font-semibold tracking-tight text-5xl mb-6">
              Case Studies
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Real-world engineering solutions spanning PHP, JavaScript, cloud platforms, and technical leadership 
              across B2B, government, and enterprise applications.
            </p>
          </div>

          {/* Featured Projects Section */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display font-semibold text-3xl">
                Featured Projects
              </h2>
              <p className="text-muted-foreground">
                Highlighted technical leadership and complex problem solving
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredCaseStudies.map((caseStudy) => (
                <CaseStudyCard
                  key={caseStudy.slug}
                  caseStudy={caseStudy}
                  featured={true}
                />
              ))}
            </div>
          </section>

          {/* Search and All Case Studies */}
          <CaseStudiesSearch allCaseStudies={allCaseStudies} />

          {/* Call to Action Section */}
          <section className="mt-20 text-center">
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl p-12">
              <h2 className="font-display font-semibold text-3xl mb-4">
                Ready to work together?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                I bring senior-level technical expertise, proven leadership experience, and a track record 
                of delivering complex solutions across diverse technology stacks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 transition-colors"
                >
                  Get in Touch
                </Link>
                <Link
                  href="/experience"
                  className="inline-flex items-center justify-center px-8 py-3 border border-border text-base font-medium rounded-md bg-background hover:bg-accent transition-colors"
                >
                  View Full Experience
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

// Dynamic metadata generation
export const metadata = generateCaseStudiesIndexMetadata()