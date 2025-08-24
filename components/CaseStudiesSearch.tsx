'use client'

import React, { useState, useMemo } from 'react'
import { searchCaseStudies, type CaseStudy } from '@/lib/case-studies'
import { CaseStudyCard } from '@/components/CaseStudyCard'
import { CTAButton } from '@/components/CTAButton'

interface CaseStudiesSearchProps {
  allCaseStudies: CaseStudy[]
}

export function CaseStudiesSearch({ allCaseStudies }: CaseStudiesSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCaseStudies = useMemo(() => {
    return searchCaseStudies(searchQuery)
  }, [searchQuery])

  return (
    <>
      {/* Search Section */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl mb-6 text-gradient-primary">
            Explore All Projects
          </h2>
          <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Search through my complete portfolio of engineering solutions and technical leadership projects
          </p>
          <div className="h-0.5 w-16 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full shadow-glow" />
        </div>
        
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-6">
              <svg className="w-5 h-5 text-neutral-400 dark:text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by technology, industry, or project type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-4 border border-neutral-300 dark:border-neutral-600 rounded-2xl bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm text-neutral-900 dark:text-neutral-100 text-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 hover:border-primary-300 dark:hover:border-primary-600 shadow-soft focus:shadow-soft-lg"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-6 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
                aria-label="Clear search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          {searchQuery && (
            <div className="mt-4 text-center">
              <p className="text-base text-neutral-600 dark:text-neutral-400 font-medium">
                {filteredCaseStudies.length} result{filteredCaseStudies.length !== 1 ? 's' : ''} found for &quot;{searchQuery}&quot;
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Search Results or All Case Studies */}
      <section>
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl mb-4 text-gradient-primary">
            {searchQuery ? 'Search Results' : 'Complete Portfolio'}
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            {searchQuery ? `${filteredCaseStudies.length} projects found` : `${allCaseStudies.length} engineering projects showcasing diverse technical expertise`}
          </p>
        </div>

        {filteredCaseStudies.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {filteredCaseStudies.map((caseStudy, index) => (
              <div key={caseStudy.slug} className="stagger-animation" style={{ animationDelay: `${index * 0.1}s` }}>
                <CaseStudyCard
                  caseStudy={caseStudy}
                  featured={caseStudy.featured}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-700 rounded-full mb-8 shadow-soft">
              <svg className="w-12 h-12 text-neutral-400 dark:text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-2xl lg:text-3xl mb-4 text-gradient-primary">
              No Projects Found
            </h3>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-md mx-auto leading-relaxed">
              Try adjusting your search terms or browse all case studies.
            </p>
            <CTAButton
              onClick={() => setSearchQuery('')}
              variant="primary"
              size="lg"
              className="btn-primary-modern"
            >
              <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Clear Search
            </CTAButton>
          </div>
        )}
      </section>
    </>
  )
}