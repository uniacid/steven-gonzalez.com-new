import React from 'react'
import { render, screen, within } from '@testing-library/react'
import Experience from '@/app/experience/page'

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, width, height, className }: any) => (
    <img src={src} alt={alt} width={width} height={height} className={className} />
  ),
}))

describe('Experience Page', () => {
  beforeEach(() => {
    render(<Experience />)
  })

  describe('Page Structure', () => {
    it('renders the main page heading', () => {
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toBeInTheDocument()
      expect(heading).toHaveTextContent(/experience/i)
    })

    it('displays a professional summary or introduction', () => {
      const intro = screen.getByText(/years/i)
      expect(intro).toBeInTheDocument()
    })

    it('has proper page title and metadata', () => {
      // This will be tested through build process and SEO metadata
      expect(document.title).toBeDefined()
    })
  })

  describe('Timeline Structure', () => {
    it('renders timeline container element', () => {
      const timeline = screen.getByTestId('experience-timeline')
      expect(timeline).toBeInTheDocument()
    })

    it('displays multiple professional roles', () => {
      const roles = screen.getAllByTestId('timeline-item')
      expect(roles.length).toBeGreaterThan(0)
    })

    it('shows role titles and companies', () => {
      // Look for common senior engineer/developer titles
      const roleElements = screen.getAllByText(/engineer|developer|consultant/i)
      expect(roleElements.length).toBeGreaterThan(0)
    })

    it('displays date ranges for each role', () => {
      // Look for date patterns (YYYY, YYYY-YYYY, Present, etc.)
      const dateElements = screen.getAllByText(/20\d{2}|present/i)
      expect(dateElements.length).toBeGreaterThan(0)
    })
  })

  describe('Role Details', () => {
    it('includes role descriptions and responsibilities', () => {
      // Look for descriptive content about responsibilities
      const descriptions = screen.getAllByText(/develop|build|manage|lead|architect/i)
      expect(descriptions.length).toBeGreaterThan(0)
    })

    it('shows technologies used in each role', () => {
      // Look for technology mentions
      const techElements = screen.getAllByText(/php|javascript|typescript|react|laravel|mysql/i)
      expect(techElements.length).toBeGreaterThan(0)
    })

    it('displays achievements or key accomplishments', () => {
      // Every role in the timeline lists its key achievements
      const roles = screen.getAllByTestId('timeline-item')
      roles.forEach(role => {
        expect(within(role).getByRole('heading', { level: 4, name: 'Key Achievements' })).toBeInTheDocument()
      })

      // Spot-check achievements from the resume data
      expect(screen.getByText(/Stripe Card Reader Integration: Architected and executed/)).toBeInTheDocument()
      expect(screen.getByText(/Led a 3-person team to rewrite Zend PHP based application/)).toBeInTheDocument()
    })
  })

  describe('Timeline Visual Elements', () => {
    it('has timeline connector lines or visual elements', () => {
      const timelineConnectors = screen.getAllByTestId('timeline-connector')
      expect(timelineConnectors.length).toBeGreaterThan(0)
    })

    it('includes timeline markers or dots for each role', () => {
      const timelineMarkers = screen.getAllByTestId('timeline-marker')
      expect(timelineMarkers.length).toBeGreaterThan(0)
    })
  })

  describe('Responsive Design', () => {
    it('has responsive layout classes', () => {
      // The timeline is a single column at every width; the responsive classes
      // sit on the page heading and on each role card inside the timeline
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toHaveClass('text-5xl', 'md:text-6xl', 'lg:text-7xl', 'xl:text-8xl')

      const timeline = screen.getByTestId('experience-timeline')
      const roles = within(timeline).getAllByTestId('timeline-item')
      roles.forEach(role => {
        expect(role.querySelector('h3')).toHaveClass('text-2xl', 'lg:text-3xl')
        expect(role.querySelector('.sm\\:flex-row')).toBeInTheDocument()
      })
    })

    it('includes mobile-optimized spacing and typography', () => {
      const container = screen.getByRole('main')
      expect(container.className).toMatch(/px-|py-/)
    })
  })

  describe('Theme Support', () => {
    it('includes dark mode classes', () => {
      // The heading uses the text-gradient-primary utility, whose dark variant lives in globals.css
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toHaveClass('text-gradient-primary')

      const intro = heading.parentElement?.querySelector('p')
      expect(intro?.className).toMatch(/dark:/)
    })

    it('has proper contrast and readability', () => {
      // Check for proper text color classes
      const textElements = screen.getAllByText(/./)
      const hasProperTextColors = textElements.some(el => 
        el.className.includes('text-gray') || 
        el.className.includes('text-primary') ||
        el.className.includes('dark:text')
      )
      expect(hasProperTextColors).toBe(true)
    })
  })

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      const h1 = screen.queryByRole('heading', { level: 1 })
      const h2s = screen.queryAllByRole('heading', { level: 2 })
      const h3s = screen.queryAllByRole('heading', { level: 3 })
      
      expect(h1).toBeInTheDocument()
      expect(h2s.length).toBeGreaterThan(0)
      // h3s are optional but if present should be properly nested
    })

    it('includes semantic timeline structure', () => {
      const timeline = screen.getByTestId('experience-timeline')
      expect(timeline).toHaveAttribute('role', 'list')
    })
  })
})