import React from 'react'
import type { Metadata } from 'next'
import { getCaseStudies, getFeaturedCaseStudies } from '@/lib/case-studies'
import { CaseStudyCard } from '@/components/CaseStudyCard'
import { CaseStudiesSearch } from '@/components/CaseStudiesSearch'
import { CTAButton } from '@/components/CTAButton'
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

      <div className="relative min-h-screen">
        {/* Background Elements */}
        <div className="absolute inset-0 mesh-gradient opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.05),transparent_50%)]" />
        
        <div className="relative py-12 px-8">
          <div className="max-w-7xl mx-auto">
            {/* Hero Section */}
            <section className="text-center mb-20 animate-fade-in-up">
              <h1 className="font-display font-black tracking-tight text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-8 text-gradient-primary">
                Case Studies
              </h1>
              <div className="h-1.5 w-32 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 mx-auto rounded-full shadow-glow animate-pulse-gentle mb-8" />
              <p className="text-xl md:text-2xl lg:text-3xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-5xl mx-auto mb-12 font-light">
                Real-world engineering solutions spanning PHP, JavaScript, cloud platforms, and technical leadership 
                across B2B, government, and enterprise applications.
              </p>
              
              {/* Summary Stats */}
              <div className="flex flex-wrap justify-center gap-8 text-base text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full shadow-glow animate-pulse-gentle" />
                  <span className="font-medium">{allCaseStudies.length} Case Studies</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-gradient-to-r from-success-500 to-success-600 rounded-full shadow-glow animate-pulse-gentle" style={{ animationDelay: '0.5s' }} />
                  <span className="font-medium">10+ Years Experience</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full shadow-glow animate-pulse-gentle" style={{ animationDelay: '1s' }} />
                  <span className="font-medium">Multiple Industries</span>
                </div>
              </div>
            </section>

            {/* Featured Projects Section */}
            <section className="mb-20 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="text-center mb-16">
                <h2 className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl mb-6 text-gradient-primary">
                  Featured Projects
                </h2>
                <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
                  Highlighted technical leadership and complex problem solving across diverse technology stacks
                </p>
                <div className="h-0.5 w-16 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full shadow-glow" />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {featuredCaseStudies.map((caseStudy, index) => (
                  <div key={caseStudy.slug} className="stagger-animation" style={{ animationDelay: `${0.4 + index * 0.1}s` }}>
                    <CaseStudyCard
                      caseStudy={caseStudy}
                      featured={true}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Search and All Case Studies */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <CaseStudiesSearch allCaseStudies={allCaseStudies} />
            </div>

            {/* Call to Action Section */}
            <section className="mt-24 text-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <div className="card-modern p-12 shadow-soft hover:shadow-soft-lg transition-all duration-500 bg-gradient-to-br from-primary-50/80 to-accent-50/80 dark:from-primary-900/20 dark:to-accent-900/20 border border-primary-200/50 dark:border-primary-800/30">
                <h2 className="font-display font-bold text-3xl lg:text-4xl mb-6 text-gradient-primary">
                  Ready to Work Together?
                </h2>
                <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                  I bring senior-level technical expertise, proven leadership experience, and a track record 
                  of delivering complex solutions across diverse technology stacks.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <CTAButton
                    href="/contact"
                    variant="primary"
                    size="lg"
                    className="btn-primary-modern px-8 py-4 text-lg font-semibold"
                  >
                    Get In Touch
                  </CTAButton>
                  <CTAButton
                    href="/experience"
                    variant="outline"
                    size="lg"
                    className="btn-secondary-modern px-8 py-4 text-lg font-semibold"
                  >
                    View Full Experience
                  </CTAButton>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}

// Dynamic metadata generation
export const metadata = generateCaseStudiesIndexMetadata()