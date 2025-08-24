'use client'

import React, { useState, useMemo } from 'react'
import { searchCaseStudies, type CaseStudy } from '@/lib/case-studies'
import { CaseStudyCard } from '@/components/CaseStudyCard'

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
      {/* Search */}
      <div className="mt-8 max-w-md mx-auto">
        <div className="relative">
          <input
            type="text"
            placeholder="Search case studies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            <span className="text-muted-foreground text-sm">
              🔍
            </span>
          </div>
        </div>
        {searchQuery && (
          <p className="mt-2 text-sm text-muted-foreground">
            {filteredCaseStudies.length} result{filteredCaseStudies.length !== 1 ? 's' : ''} found
          </p>
        )}
      </div>

      {/* Search Results or All Case Studies */}
      <section className={searchQuery ? 'mt-12' : 'mt-16'}>
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-semibold text-3xl">
            {searchQuery ? 'Search Results' : 'All Case Studies'}
          </h2>
          <p className="text-muted-foreground">
            {searchQuery ? `${filteredCaseStudies.length} projects found` : `${allCaseStudies.length} projects total`}
          </p>
        </div>

        {filteredCaseStudies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCaseStudies.map((caseStudy) => (
              <CaseStudyCard
                key={caseStudy.slug}
                caseStudy={caseStudy}
                featured={false}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-display font-semibold text-xl mb-2">
              No case studies found
            </h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search terms or browse all case studies.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-md transition-colors"
            >
              Clear search
            </button>
          </div>
        )}
      </section>
    </>
  )
}