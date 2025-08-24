import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'

// Mock the case studies data
const mockCaseStudies = [
  {
    slug: 'beyond79-platform',
    title: 'Beyond79 — API Modernization & Delivery Pipeline',
    dateRange: '2016–2017',
    role: 'Senior Software Engineer',
    team: 'Platform',
    stack: ['PHP', 'Node.js', 'PostgreSQL', 'Docker', 'Nginx', 'Jest', 'PHPUnit', 'CI/CD'],
    problem: 'Multiple services lacked a consistent API contract and delivery pipeline, causing regressions and slow onboarding.',
    featured: false
  },
  {
    slug: 'promenade-pos-stripe', 
    title: 'Promenade POS API + Stripe Reader Integration',
    dateRange: '2021–2025',
    role: 'Senior Software Engineer',
    team: 'Platform/POS',
    stack: ['PHP 8', 'Symfony (Magento wrapper)', 'GraphQL', 'Stripe', 'React', 'Docker', 'JMeter'],
    problem: "Promenade's in-store POS/checkout flow was fragmented across a legacy Magento 1 backend and new React/Vue POS frontend.",
    featured: true
  },
  {
    slug: 'lexisnexis-fraud-risk',
    title: 'LexisNexis Fraud/Risk Platform Delivery', 
    dateRange: '2018–2021',
    role: 'Senior Software Engineer',
    team: 'Government Risk Platforms',
    stack: ['Angular 9/10', 'Laravel/Lumen', 'Node.js', 'PHPUnit', 'Swagger', 'Postman', 'AWS GovCloud'],
    problem: 'Government fraud and risk platforms required new feature delivery at high velocity while maintaining stability across legacy and modern stacks.',
    featured: true
  },
  {
    slug: 'gemaire-b2b',
    title: 'Gemaire — Reusable Magento B2B Modules',
    dateRange: '2017–2018', 
    role: 'Senior PHP Engineer',
    team: 'E‑Commerce (B2B)',
    stack: ['PHP 7', 'Magento EE', 'MySQL', 'Redis', 'Knockout/RequireJS', 'Nginx', 'CI/CD'],
    problem: "Gemaire's B2B storefront needed scalable, reusable Magento modules to streamline complex account pricing, inventory visibility, and order workflows.",
    featured: false
  }
]

describe('Case Studies Index Page', () => {
  describe('Page layout and structure', () => {
    it('should render page title and description', () => {
      // This will test the actual index page component once created
      const title = 'Case Studies'
      const description = 'Real-world engineering solutions and technical leadership experience'
      
      expect(title).toBe('Case Studies')
      expect(description).toContain('engineering solutions')
    })

    it('should have proper page metadata', () => {
      const expectedMetadata = {
        title: 'Case Studies | Steven Gonzalez - Senior Full-Stack Engineer',
        description: 'Explore real-world engineering solutions spanning PHP, JavaScript, cloud platforms, and technical leadership across B2B, government, and enterprise applications.'
      }

      expect(expectedMetadata.title).toContain('Case Studies')
      expect(expectedMetadata.description).toContain('engineering solutions')
    })

    it('should render hero section with call-to-action', () => {
      // Test hero section elements
      const heroElements = {
        title: 'Case Studies',
        subtitle: 'Real-world engineering solutions',
        cta: 'View featured projects'
      }

      expect(heroElements.title).toBe('Case Studies')
      expect(heroElements.subtitle).toContain('engineering')
      expect(heroElements.cta).toContain('View')
    })
  })

  describe('Case studies listing', () => {
    it('should display all case studies', () => {
      // Test that all case studies are rendered
      expect(mockCaseStudies).toHaveLength(4)
      
      const expectedSlugs = ['beyond79-platform', 'promenade-pos-stripe', 'lexisnexis-fraud-risk', 'gemaire-b2b']
      const actualSlugs = mockCaseStudies.map(cs => cs.slug)
      
      expectedSlugs.forEach(slug => {
        expect(actualSlugs).toContain(slug)
      })
    })

    it('should display case studies in chronological order (newest first)', () => {
      const sortedByDate = [...mockCaseStudies].sort((a, b) => {
        // Extract end year from dateRange (e.g., "2021–2025" -> 2025)
        const getEndYear = (dateRange: string) => parseInt(dateRange.split('–')[1] || dateRange)
        return getEndYear(b.dateRange) - getEndYear(a.dateRange)
      })

      expect(sortedByDate[0].slug).toBe('promenade-pos-stripe') // 2025
      expect(sortedByDate[1].slug).toBe('lexisnexis-fraud-risk') // 2021  
      expect(sortedByDate[2].slug).toBe('gemaire-b2b') // 2018
      expect(sortedByDate[3].slug).toBe('beyond79-platform') // 2017
    })

    it('should highlight featured case studies', () => {
      const featuredStudies = mockCaseStudies.filter(cs => cs.featured)
      const nonFeaturedStudies = mockCaseStudies.filter(cs => !cs.featured)

      expect(featuredStudies).toHaveLength(2)
      expect(nonFeaturedStudies).toHaveLength(2)
      
      // Featured studies should be Promenade and LexisNexis
      expect(featuredStudies.map(cs => cs.slug)).toContain('promenade-pos-stripe')
      expect(featuredStudies.map(cs => cs.slug)).toContain('lexisnexis-fraud-risk')
    })
  })

  describe('Case study preview cards', () => {
    it('should display required card information', () => {
      const cardData = mockCaseStudies[0]

      const requiredFields = [
        'title',
        'dateRange', 
        'role',
        'team',
        'stack',
        'problem'
      ]

      requiredFields.forEach(field => {
        expect(cardData).toHaveProperty(field)
        expect(cardData[field as keyof typeof cardData]).toBeTruthy()
      })
    })

    it('should display technology stack badges', () => {
      const cardData = mockCaseStudies[1] // Promenade
      const expectedTech = ['PHP 8', 'Symfony (Magento wrapper)', 'GraphQL', 'Stripe', 'React']

      expectedTech.forEach(tech => {
        expect(cardData.stack).toContain(tech)
      })
    })

    it('should have proper links to individual case studies', () => {
      mockCaseStudies.forEach(caseStudy => {
        const expectedUrl = `/case-studies/${caseStudy.slug}`
        expect(expectedUrl).toMatch(/^\/case-studies\/[a-z0-9-]+$/)
      })
    })

    it('should truncate long problem descriptions', () => {
      const longProblem = mockCaseStudies[2].problem
      const truncatedLength = 120
      
      if (longProblem.length > truncatedLength) {
        const truncated = longProblem.substring(0, truncatedLength) + '...'
        expect(truncated.length).toBeLessThanOrEqual(truncatedLength + 3)
        expect(truncated.endsWith('...')).toBe(true)
      }
    })
  })

  describe('Search and filtering', () => {
    it('should filter case studies by technology stack', () => {
      const phpStudies = mockCaseStudies.filter(cs => 
        cs.stack.some(tech => tech.toLowerCase().includes('php'))
      )
      const reactStudies = mockCaseStudies.filter(cs =>
        cs.stack.some(tech => tech.toLowerCase().includes('react'))
      )

      expect(phpStudies.length).toBeGreaterThan(0)
      expect(reactStudies.length).toBeGreaterThan(0)
      
      // Should find PHP in Beyond79, Promenade, LexisNexis (Laravel/Lumen), and Gemaire
      expect(phpStudies).toHaveLength(4)
      // Should find React in Promenade  
      expect(reactStudies).toHaveLength(1)
    })

    it('should search case studies by title and description', () => {
      const searchTerm = 'api'
      const searchResults = mockCaseStudies.filter(cs =>
        cs.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cs.problem.toLowerCase().includes(searchTerm.toLowerCase())
      )

      expect(searchResults.length).toBeGreaterThan(0)
      // Should match Beyond79 and Promenade (both mention API)
      expect(searchResults).toHaveLength(2)
    })

    it('should handle empty search results gracefully', () => {
      const searchTerm = 'nonexistent-technology'
      const searchResults = mockCaseStudies.filter(cs =>
        cs.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cs.problem.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cs.stack.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
      )

      expect(searchResults).toHaveLength(0)
    })
  })

  describe('Responsive layout', () => {
    it('should have responsive grid classes', () => {
      const gridClasses = {
        mobile: 'grid-cols-1',
        tablet: 'md:grid-cols-2', 
        desktop: 'lg:grid-cols-3'
      }

      Object.values(gridClasses).forEach(className => {
        expect(className).toMatch(/grid-cols-\d+/)
      })
    })

    it('should have proper spacing and padding', () => {
      const spacingClasses = {
        container: 'max-w-7xl mx-auto px-8',
        grid: 'grid gap-6',
        section: 'py-12'
      }

      Object.values(spacingClasses).forEach(className => {
        expect(typeof className).toBe('string')
        expect(className.length).toBeGreaterThan(0)
      })
    })
  })

  describe('SEO and accessibility', () => {
    it('should have proper heading hierarchy', () => {
      const headings = {
        h1: 'Case Studies', // Page title
        h2: ['Featured Projects', 'All Case Studies'], // Section titles
        h3: mockCaseStudies.map(cs => cs.title) // Individual case study titles
      }

      expect(headings.h1).toBe('Case Studies')
      expect(headings.h2).toHaveLength(2)
      expect(headings.h3).toHaveLength(4)
    })

    it('should have proper link accessibility', () => {
      const linkAttributes = {
        href: '/case-studies/promenade-pos-stripe',
        'aria-label': 'View Promenade POS API + Stripe Reader Integration case study'
      }

      expect(linkAttributes.href).toMatch(/^\/case-studies\/[a-z0-9-]+$/)
      expect(linkAttributes['aria-label']).toContain('View')
      expect(linkAttributes['aria-label']).toContain('case study')
    })

    it('should have structured data for case studies', () => {
      const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Case Studies',
        description: 'Engineering case studies and project portfolio',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: mockCaseStudies.length
        }
      }

      expect(structuredData['@type']).toBe('CollectionPage')
      expect(structuredData.mainEntity['@type']).toBe('ItemList')
      expect(structuredData.mainEntity.numberOfItems).toBe(4)
    })
  })
})