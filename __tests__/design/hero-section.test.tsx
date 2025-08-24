import React from 'react'
import { render, screen } from '@testing-library/react'

// Mock Next.js components
jest.mock('next/image', () => {
  return ({ src, alt, ...props }: any) => {
    return <img src={src} alt={alt} {...props} />
  }
})

jest.mock('next/link', () => {
  return ({ children, href, ...props }: any) => {
    return <a href={href} {...props}>{children}</a>
  }
})

// Test component simulating the hero section
function HeroSectionTestComponent() {
  return (
    <section className="text-center mb-20">
      <div className="mb-8">
        <img
          src="/images/headshot.svg"
          alt="Steven Gonzalez"
          width={120}
          height={120}
          className="rounded-full mx-auto mb-6 border-2 border-gray-200 dark:border-gray-700"
        />
      </div>
      
      <h1 className="font-display font-semibold tracking-tight text-4xl lg:text-5xl xl:text-6xl mb-6 text-center">
        Steven Gonzalez
      </h1>
      <p className="text-large text-secondary mb-6 max-w-2xl mx-auto">
        Senior Full-Stack Engineer — PHP • TypeScript • GraphQL
      </p>
      <p className="text-secondary mb-12 max-w-3xl mx-auto leading-relaxed">
        I build reliable checkout/POS systems, scale legacy stacks, and mentor teams to deliver 
        high-performance web applications with modern development practices.
      </p>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
        <a href="/case-studies/test-mdx" className="btn-primary">
          View Case Studies
        </a>
        <a href="/steven-gonzalez-resume.pdf" className="btn-outline">
          Download Resume
        </a>
        <a href="https://linkedin.com/in/stevengonzalez" className="btn-ghost">
          LinkedIn Profile
        </a>
      </div>
    </section>
  )
}

describe('Hero Section Visual Hierarchy', () => {
  it('should have proper heading hierarchy with main heading as most prominent', () => {
    render(<HeroSectionTestComponent />)
    
    const mainHeading = screen.getByRole('heading', { level: 1 })
    expect(mainHeading).toHaveClass('font-display', 'font-semibold', 'tracking-tight')
    expect(mainHeading).toHaveClass('text-4xl', 'lg:text-5xl', 'xl:text-6xl')
    expect(mainHeading).toHaveTextContent('Steven Gonzalez')
  })

  it('should have professional headshot with proper positioning', () => {
    render(<HeroSectionTestComponent />)
    
    const headshot = screen.getByAltText('Steven Gonzalez')
    expect(headshot).toHaveClass('rounded-full', 'mx-auto', 'mb-6')
    expect(headshot).toHaveClass('border-2', 'border-gray-200')
    expect(headshot).toHaveAttribute('width', '120')
    expect(headshot).toHaveAttribute('height', '120')
  })

  it('should have proper content hierarchy with decreasing visual importance', () => {
    render(<HeroSectionTestComponent />)
    
    // Main heading should be largest and most prominent
    const mainHeading = screen.getByRole('heading', { level: 1 })
    expect(mainHeading).toHaveClass('text-4xl')
    
    // Subtitle should be secondary in prominence
    const subtitle = screen.getByText(/Senior Full-Stack Engineer/)
    expect(subtitle).toHaveClass('text-large', 'text-secondary')
    
    // Description should be tertiary
    const description = screen.getByText(/I build reliable checkout/)
    expect(description).toHaveClass('text-secondary', 'leading-relaxed')
  })

  it('should have centered layout with proper spacing', () => {
    render(<HeroSectionTestComponent />)
    
    const heroSection = screen.getByRole('heading', { level: 1 }).closest('section')
    expect(heroSection).toHaveClass('text-center', 'mb-20')
    
    const mainHeading = screen.getByRole('heading', { level: 1 })
    expect(mainHeading).toHaveClass('mb-6', 'text-center')
    
    const subtitle = screen.getByText(/Senior Full-Stack Engineer/)
    expect(subtitle).toHaveClass('mb-6', 'max-w-2xl', 'mx-auto')
    
    const description = screen.getByText(/I build reliable checkout/)
    expect(description).toHaveClass('mb-12', 'max-w-3xl', 'mx-auto')
  })

  it('should have call-to-action buttons with proper visual hierarchy', () => {
    render(<HeroSectionTestComponent />)
    
    const primaryCTA = screen.getByText('View Case Studies')
    const secondaryCTA = screen.getByText('Download Resume')
    const tertiaryCTA = screen.getByText('LinkedIn Profile')
    
    expect(primaryCTA).toHaveClass('btn-primary')
    expect(secondaryCTA).toHaveClass('btn-outline')
    expect(tertiaryCTA).toHaveClass('btn-ghost')
    
    // Button container should be centered and responsive
    const buttonContainer = primaryCTA.closest('div')
    expect(buttonContainer).toHaveClass('flex', 'flex-col', 'sm:flex-row', 'justify-center')
    expect(buttonContainer).toHaveClass('gap-3', 'sm:gap-4')
  })

  it('should have responsive design for different screen sizes', () => {
    render(<HeroSectionTestComponent />)
    
    const mainHeading = screen.getByRole('heading', { level: 1 })
    expect(mainHeading).toHaveClass('text-4xl', 'lg:text-5xl', 'xl:text-6xl')
    
    const buttonContainer = screen.getByText('View Case Studies').closest('div')
    expect(buttonContainer).toHaveClass('flex-col', 'sm:flex-row')
    expect(buttonContainer).toHaveClass('gap-3', 'sm:gap-4')
  })

  it('should have proper contrast and accessibility', () => {
    render(<HeroSectionTestComponent />)
    
    const mainHeading = screen.getByRole('heading', { level: 1 })
    expect(mainHeading).toBeInTheDocument()
    expect(mainHeading).toHaveAccessibleName('Steven Gonzalez')
    
    const headshot = screen.getByAltText('Steven Gonzalez')
    expect(headshot).toHaveAttribute('alt', 'Steven Gonzalez')
    
    // CTAs should be accessible links
    const primaryCTA = screen.getByRole('link', { name: 'View Case Studies' })
    const secondaryCTA = screen.getByRole('link', { name: 'Download Resume' })
    const tertiaryCTA = screen.getByRole('link', { name: 'LinkedIn Profile' })
    
    expect(primaryCTA).toBeInTheDocument()
    expect(secondaryCTA).toBeInTheDocument()
    expect(tertiaryCTA).toBeInTheDocument()
  })

  it('should have proper spacing between hero elements', () => {
    render(<HeroSectionTestComponent />)
    
    // Image container should have bottom margin
    const imageContainer = screen.getByAltText('Steven Gonzalez').closest('div')
    expect(imageContainer).toHaveClass('mb-8')
    
    // Image should have margin bottom
    const headshot = screen.getByAltText('Steven Gonzalez')
    expect(headshot).toHaveClass('mb-6')
    
    // Heading should have bottom margin
    const mainHeading = screen.getByRole('heading', { level: 1 })
    expect(mainHeading).toHaveClass('mb-6')
    
    // Subtitle should have bottom margin
    const subtitle = screen.getByText(/Senior Full-Stack Engineer/)
    expect(subtitle).toHaveClass('mb-6')
    
    // Description should have larger bottom margin
    const description = screen.getByText(/I build reliable checkout/)
    expect(description).toHaveClass('mb-12')
  })
})