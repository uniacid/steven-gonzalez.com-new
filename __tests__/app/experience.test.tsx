/**
 * Tests for Experience Page Components
 */

import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Experience from '@/app/experience/page'


describe('Experience Page', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks()
  })

  describe('Page Structure', () => {
    it('should render the page header with correct title and description', () => {
      render(<Experience />)
      
      expect(screen.getByRole('heading', { name: /Professional Experience/i })).toBeInTheDocument()
      expect(screen.getByText(/Over.*years.*full-stack development experience/i)).toBeInTheDocument()
    })

    it('should have proper semantic structure', () => {
      render(<Experience />)
      
      expect(screen.getByRole('main')).toBeInTheDocument()
      expect(screen.getByRole('list', { name: /Professional experience timeline/i })).toBeInTheDocument()
    })

    it('should have background elements for visual design', () => {
      render(<Experience />)
      
      const backgroundElements = document.querySelectorAll('.mesh-gradient, [class*="bg-[radial-gradient"]')
      expect(backgroundElements.length).toBeGreaterThan(0)
    })
  })

  describe('Timeline Components', () => {
    it('should render timeline items for each experience', () => {
      render(<Experience />)
      
      const timelineItems = screen.getAllByTestId('timeline-item')
      expect(timelineItems).toHaveLength(7) // Updated for real data
    })

    it('should display company names and roles correctly', () => {
      render(<Experience />)
      
      expect(screen.getByText('Promenade Group')).toBeInTheDocument()
      expect(screen.getByText('LexisNexis Risk')).toBeInTheDocument()
      expect(screen.getByText('Sync Development, Inc.')).toBeInTheDocument()
      expect(screen.getAllByText('Senior Software Engineer').length).toBeGreaterThan(0)
    })

    it('should display date ranges and locations', () => {
      render(<Experience />)
      
      expect(screen.getByText('June 2021 – Aug 2025')).toBeInTheDocument()
      expect(screen.getByText('Nov 2018 – Mar 2021')).toBeInTheDocument()
      expect(screen.getByText('July 2016 – Present')).toBeInTheDocument()
      expect(screen.getByText('Remote - Boca Raton, FL')).toBeInTheDocument()
      expect(screen.getAllByText('Boca Raton, FL').length).toBeGreaterThan(0)
    })

    it('should render timeline visual elements', () => {
      render(<Experience />)
      
      const timelineConnectors = screen.getAllByTestId('timeline-connector')
      const timelineMarkers = screen.getAllByTestId('timeline-marker')
      
      expect(timelineConnectors.length).toBeGreaterThan(0)
      expect(timelineMarkers.length).toBeGreaterThan(0)
    })

    it('should display job descriptions as bullet points', () => {
      render(<Experience />)
      
      expect(screen.getByText(/Collaborated closely with product and design teams/)).toBeInTheDocument()
      expect(screen.getByText(/Built new features.*fraud and risk applications/)).toBeInTheDocument()
    })

    it('should display achievements when present', () => {
      render(<Experience />)
      
      expect(screen.getAllByText('Key Achievements').length).toBeGreaterThan(0)
      expect(screen.getByText(/POS Testing Design/)).toBeInTheDocument()
      expect(screen.getByText(/Led a 3-person team/)).toBeInTheDocument()
    })

    it('should display technology badges', () => {
      render(<Experience />)
      
      // Technology badges should be rendered using SkillBadge component
      expect(screen.getByText('React')).toBeInTheDocument()
      expect(screen.getByText('Angular 9/10')).toBeInTheDocument()
      expect(screen.getAllByText('Docker').length).toBeGreaterThan(0)
    })
  })

  describe('Call to Action Section', () => {
    it('should render CTA section with contact and download buttons', () => {
      render(<Experience />)
      
      expect(screen.getByText('Ready to Work Together?')).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /Get In Touch/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /Resume/i })).toBeInTheDocument()
    })

    it('should have correct links in CTA buttons', () => {
      render(<Experience />)
      
      const contactLink = screen.getByRole('link', { name: /Get In Touch/i })
      const resumeLink = screen.getByRole('link', { name: /Resume/i })
      
      expect(contactLink).toHaveAttribute('href', '/contact')
      expect(resumeLink).toHaveAttribute('href', '/steven-gonzalez-resume.pdf')
    })
  })

  describe('Accessibility', () => {
    it('should have proper ARIA labels and roles', () => {
      render(<Experience />)
      
      expect(screen.getByRole('list', { name: /Professional experience timeline/i })).toBeInTheDocument()
      
      const listItems = screen.getAllByRole('listitem')
      expect(listItems.length).toBeGreaterThan(0)
    })

    it('should have screen reader only content for timeline description', () => {
      render(<Experience />)
      
      expect(screen.getByText('Career Timeline')).toHaveClass('sr-only')
    })

    it('should have proper heading hierarchy', () => {
      render(<Experience />)
      
      const h1 = screen.getByRole('heading', { level: 1 })
      const h2s = screen.getAllByRole('heading', { level: 2 })
      const h3s = screen.getAllByRole('heading', { level: 3 })
      
      expect(h1).toHaveTextContent(/Professional Experience/i)
      expect(h2s.length).toBeGreaterThan(0)
      expect(h3s.length).toBeGreaterThan(0)
    })
  })

  describe('Responsive Design', () => {
    it('should have responsive classes for different screen sizes', () => {
      render(<Experience />)
      
      // Check for responsive text sizing
      const mainHeading = screen.getByRole('heading', { name: /Professional Experience/i })
      expect(mainHeading).toHaveClass('text-5xl', 'md:text-6xl', 'lg:text-7xl', 'xl:text-8xl')
      
      // Check for responsive spacing
      const mainContainer = screen.getByRole('main')
      expect(mainContainer).toHaveClass('py-16', 'px-8')
    })

    it('should have responsive layout for company info', () => {
      render(<Experience />)
      
      // Timeline items should have responsive flex layouts
      const timelineItems = document.querySelectorAll('[data-testid="timeline-item"]')
      timelineItems.forEach(item => {
        const companyInfo = item.querySelector('.sm\\:flex-row, .sm\\:items-center, .sm\\:justify-between')
        expect(companyInfo).toBeTruthy()
      })
    })
  })

  describe('Animation and Visual Effects', () => {
    it('should have animation classes for staggered entrance', () => {
      render(<Experience />)
      
      const animatedElements = document.querySelectorAll('.animate-fade-in-up, .stagger-animation')
      expect(animatedElements.length).toBeGreaterThan(0)
    })

    it('should have hover effects on timeline items', () => {
      render(<Experience />)
      
      const cards = document.querySelectorAll('.card-hover-subtle, .hover\\:shadow-soft-lg')
      expect(cards.length).toBeGreaterThan(0)
    })

    it('should have gradient and visual enhancement classes', () => {
      render(<Experience />)
      
      const gradientElements = document.querySelectorAll('.text-gradient-primary, .shadow-glow')
      expect(gradientElements.length).toBeGreaterThan(0)
    })
  })

  describe('Timeline End Marker', () => {
    it('should render timeline end marker with career journey message', () => {
      render(<Experience />)
      
      expect(screen.getByText('Career Journey Continues...')).toBeInTheDocument()
    })

    it('should have proper styling for end marker', () => {
      render(<Experience />)
      
      const endMarker = screen.getByText('Career Journey Continues...')
      expect(endMarker).toHaveClass('inline-block', 'font-semibold', 'rounded-2xl')
    })
  })

  describe('Data Integration', () => {
    it('should render with real experience data', () => {
      render(<Experience />)
      
      // Should have multiple experience entries
      const timelineItems = screen.getAllByTestId('timeline-item')
      expect(timelineItems.length).toBeGreaterThan(0)
      
      // Should display real company names
      expect(screen.getByText('Promenade Group')).toBeInTheDocument()
      expect(screen.getByText('LexisNexis Risk')).toBeInTheDocument()
    })

    describe('career duration', () => {
      // The duration is derived from the current year (career start: 2007),
      // so pin the clock instead of depending on when the suite runs
      afterEach(() => {
        jest.useRealTimers()
      })

      it('should display accurate career duration', () => {
        jest.useFakeTimers({ now: new Date('2025-08-24T12:00:00Z') })
        render(<Experience />)

        // Should show 18 years (from lib/experience calculation)
        expect(screen.getByText(/Over 18 years/)).toBeInTheDocument()
      })

      it('should advance the career duration with the calendar year', () => {
        jest.useFakeTimers({ now: new Date('2026-12-23T12:00:00Z') })
        render(<Experience />)

        expect(screen.getByText(/Over 19 years/)).toBeInTheDocument()
      })
    })
  })
})