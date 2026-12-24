import React from 'react'
import { render, screen } from '@testing-library/react'
import About from '@/app/about/page'

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, width, height, className, priority }: any) => (
    <img 
      src={src} 
      alt={alt} 
      width={width} 
      height={height} 
      className={className}
      data-priority={priority}
    />
  ),
}))

describe('About Page', () => {
  beforeEach(() => {
    render(<About />)
  })

  describe('Page Structure', () => {
    it('renders the main page heading', () => {
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toBeInTheDocument()
      expect(heading).toHaveTextContent(/about/i)
    })

    it('has proper page structure with main element', () => {
      const mainElement = screen.getByRole('main')
      expect(mainElement).toBeInTheDocument()
    })

    it('includes page introduction or subtitle', () => {
      const intro = screen.getByText(/Senior Full-Stack Engineer with 18\+ years of experience/i)
      expect(intro).toBeInTheDocument()
    })
  })

  describe('Professional Headshot', () => {
    it('displays professional headshot image', () => {
      const headshot = screen.getByAltText(/Steven Gonzalez/i)
      expect(headshot).toBeInTheDocument()
    })

    it('uses optimized image with proper attributes', () => {
      const headshot = screen.getByAltText(/Steven Gonzalez/i)
      expect(headshot).toHaveAttribute('src', '/images/headshot.svg')
      expect(headshot).toHaveAttribute('width')
      expect(headshot).toHaveAttribute('height')
    })

    it('includes priority loading for above-the-fold image', () => {
      const headshot = screen.getByAltText(/Steven Gonzalez/i)
      expect(headshot).toHaveAttribute('data-priority', 'true')
    })

    it('has proper styling and layout', () => {
      const headshot = screen.getByAltText(/Steven Gonzalez/i)
      expect(headshot).toHaveClass('rounded-full')
    })
  })

  describe('Professional Summary', () => {
    it('includes professional summary section', () => {
      const summarySection = screen.getByTestId('professional-summary')
      expect(summarySection).toBeInTheDocument()
    })

    it('displays years of experience', () => {
      const experienceText = screen.getAllByText(/\d+\+?\s*years?/i)
      expect(experienceText.length).toBeGreaterThan(0)
    })

    it('mentions core technologies and expertise', () => {
      const techMention = screen.getAllByText(/PHP|TypeScript|React|Laravel|full-stack/i)
      expect(techMention.length).toBeGreaterThan(0)
    })

    it('includes professional positioning statement', () => {
      const positioning = screen.getAllByText(/senior|lead|architect|expert/i)
      expect(positioning.length).toBeGreaterThan(0)
    })
  })

  describe('Personal Background', () => {
    it('includes personal background section', () => {
      const backgroundSection = screen.getByTestId('personal-background')
      expect(backgroundSection).toBeInTheDocument()
    })

    it('provides insight into professional journey', () => {
      const journeyText = screen.getAllByText(/journey|started|began|passion|interest/i)
      expect(journeyText.length).toBeGreaterThan(0)
    })

    it('mentions professional values or approach', () => {
      const valuesText = screen.getAllByText(/quality|collaboration|innovation|problem-solving|mentoring/i)
      expect(valuesText.length).toBeGreaterThan(0)
    })

    it('includes current professional focus', () => {
      const currentFocus = screen.getAllByText(/currently|focus|specialize|working/i)
      expect(currentFocus.length).toBeGreaterThan(0)
    })
  })

  describe('Professional Positioning', () => {
    it('includes leadership experience mention', () => {
      const leadership = screen.getAllByText(/lead|manage|mentor|team|guide/i)
      expect(leadership.length).toBeGreaterThan(0)
    })

    it('highlights technical expertise areas', () => {
      const expertise = screen.getAllByText(/expertise|specialization|proficient|experience/i)
      expect(expertise.length).toBeGreaterThan(0)
    })

    it('mentions project delivery or impact', () => {
      const impact = screen.getAllByText(/deliver|build|create|impact|solutions/i)
      expect(impact.length).toBeGreaterThan(0)
    })
  })

  describe('Contact Integration', () => {
    it('includes call-to-action for contact', () => {
      const contactCTA = screen.getByText(/contact|connect|reach out|get in touch/i)
      expect(contactCTA).toBeInTheDocument()
    })

    it('has links to contact page', () => {
      const contactLinks = screen.getAllByRole('link')
      const hasContactLink = contactLinks.some(link => 
        link.getAttribute('href')?.includes('/contact')
      )
      expect(hasContactLink).toBe(true)
    })

    it('includes professional social links', () => {
      const socialLinks = screen.getAllByRole('link')
      const hasLinkedIn = socialLinks.some(link => 
        link.getAttribute('href')?.includes('linkedin')
      )
      expect(hasLinkedIn).toBe(true)
    })
  })

  describe('Visual Design', () => {
    it('has professional layout with proper sections', () => {
      const sections = screen.getAllByRole('region')
      expect(sections.length).toBeGreaterThan(0)
    })

    it('includes visual hierarchy with headings', () => {
      const h1 = screen.queryByRole('heading', { level: 1 })
      const h2s = screen.queryAllByRole('heading', { level: 2 })
      
      expect(h1).toBeInTheDocument()
      expect(h2s.length).toBeGreaterThan(0)
    })

    it('has consistent spacing and typography', () => {
      const mainContent = screen.getByRole('main')
      expect(mainContent.className).toMatch(/py-|px-/)
    })
  })

  describe('Responsive Design', () => {
    it('has responsive layout classes', () => {
      // Check for responsive classes in the page content
      const container = screen.getByRole('main').querySelector('.max-w-6xl')
      expect(container).toBeInTheDocument()
    })

    it('adapts image size for different screens', () => {
      const headshot = screen.getByAltText(/Steven Gonzalez/i)
      expect(headshot).toHaveAttribute('width')
      expect(headshot).toHaveAttribute('height')
    })

    it('has mobile-optimized content flow', () => {
      const contentSections = screen.getAllByTestId(/professional-summary|personal-background/)
      expect(contentSections.length).toBeGreaterThan(0)
      contentSections.forEach(section => {
        expect(section).toBeInTheDocument()
      })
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

    it('has theme-aware content styling', () => {
      const contentElements = screen.getAllByText(/./)[0]
      const parentContainer = contentElements.closest('div')
      expect(parentContainer?.innerHTML || '').toMatch(/dark:/)
    })
  })

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      const h1 = screen.queryByRole('heading', { level: 1 })
      const h2s = screen.queryAllByRole('heading', { level: 2 })
      
      expect(h1).toBeInTheDocument()
      expect(h2s.length).toBeGreaterThan(0)
    })

    it('includes semantic section elements', () => {
      const summarySection = screen.getByTestId('professional-summary')
      const backgroundSection = screen.getByTestId('personal-background')
      
      expect(summarySection.tagName).toBe('SECTION')
      expect(backgroundSection.tagName).toBe('SECTION')
    })

    it('has descriptive alt text for images', () => {
      const headshot = screen.getByAltText(/Steven Gonzalez/i)
      expect(headshot).toHaveAttribute('alt')
      expect(headshot.getAttribute('alt')).not.toBe('')
    })

    it('includes ARIA labels for interactive elements', () => {
      const links = screen.getAllByRole('link')
      links.forEach(link => {
        const hasAccessibleName = link.textContent || link.getAttribute('aria-label')
        expect(hasAccessibleName).toBeTruthy()
      })
    })
  })

  describe('SEO and Meta Information', () => {
    it('has proper page title', () => {
      expect(document.title).toBeDefined()
    })

    it('includes structured content for search engines', () => {
      const summarySection = screen.getByTestId('professional-summary')
      const backgroundSection = screen.getByTestId('personal-background')
      
      expect(summarySection).toBeInTheDocument()
      expect(backgroundSection).toBeInTheDocument()
    })
  })

  describe('Content Quality', () => {
    it('provides comprehensive professional information', () => {
      // Should have substantial content, not just placeholders
      const allText = screen.getByRole('main').textContent || ''
      expect(allText.length).toBeGreaterThan(500) // Ensure substantial content
    })

    it('maintains professional tone and clarity', () => {
      const summarySection = screen.getByTestId('professional-summary')
      expect(summarySection.textContent).toBeTruthy()
      expect(summarySection.textContent?.length || 0).toBeGreaterThan(100)
    })

    it('provides specific rather than generic information', () => {
      // Should mention specific technologies, not just generic terms
      const specificMentions = screen.queryAllByText(/PHP|TypeScript|React|Laravel|GraphQL|10\+?\s*years/i)
      expect(specificMentions.length).toBeGreaterThan(0)
    })
  })
})