import React from 'react'
import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, width, height, className }: any) => (
    <img src={src} alt={alt} width={width} height={height} className={className} />
  ),
}))


describe('Home Page', () => {
  beforeEach(() => {
    render(<Home />)
  })

  describe('Hero Section', () => {
    it('renders the main heading with correct text', () => {
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toHaveTextContent('Steven Gonzalez')
      expect(heading).toHaveClass('font-display', 'font-bold', 'tracking-tight')
    })

    it('displays professional headshot with proper attributes', () => {
      const headshot = screen.getByAltText('Steven Gonzalez')
      expect(headshot).toBeInTheDocument()
      expect(headshot).toHaveAttribute('src', '/images/headshot.svg')
      expect(headshot).toHaveAttribute('width', '160')
      expect(headshot).toHaveAttribute('height', '160')
      expect(headshot).toHaveClass('rounded-full')
    })

    it('shows professional title and key technologies', () => {
      expect(screen.getByText('Senior Full-Stack Engineer')).toBeInTheDocument()
      // Check for technologies in hero section context
      const heroSection = screen.getByText('Senior Full-Stack Engineer').closest('section')
      expect(heroSection).toHaveTextContent('PHP')
      expect(heroSection).toHaveTextContent('TypeScript')
      expect(heroSection).toHaveTextContent('GraphQL')
    })

    it('displays professional description', () => {
      const description = screen.getByText(/I build reliable checkout\/POS systems/)
      expect(description).toBeInTheDocument()
      expect(description).toHaveClass('text-lg', 'md:text-xl')
    })

    it('renders achievement indicators', () => {
      expect(screen.getByText('10+ Years Experience')).toBeInTheDocument()
      expect(screen.getByText('50+ Projects Delivered')).toBeInTheDocument()
      expect(screen.getByText('Team Leadership')).toBeInTheDocument()
    })
  })

  describe('CTA Buttons', () => {
    it('displays View Case Studies button with correct link', () => {
      const caseStudiesButton = screen.getByRole('link', { name: /view case studies/i })
      expect(caseStudiesButton).toBeInTheDocument()
      expect(caseStudiesButton).toHaveAttribute('href', '/case-studies/test-mdx')
    })

    it('shows resume download button', () => {
      const resumeButton = screen.getByRole('link', { name: /resume/i })
      expect(resumeButton).toBeInTheDocument()
      expect(resumeButton).toHaveAttribute('href', '/steven-gonzalez-resume.pdf')
    })

    it('displays LinkedIn contact button', () => {
      const linkedinButton = screen.getByRole('link', { name: /linkedin/i })
      expect(linkedinButton).toBeInTheDocument()
      expect(linkedinButton).toHaveAttribute('href', 'https://www.linkedin.com/in/steven-gonzalez-3999b78/')
    })
  })

  describe('Skills Preview Section', () => {
    it('renders skills section heading', () => {
      const heading = screen.getByRole('heading', { level: 2, name: /core technologies/i })
      expect(heading).toBeInTheDocument()
      expect(heading).toHaveClass('font-display', 'font-semibold')
    })

    it('displays primary technology stack', () => {
      expect(screen.getByText('Primary Stack')).toBeInTheDocument()
      // Check within the primary stack section
      const primarySection = screen.getByText('Primary Stack').closest('div')
      expect(primarySection).toHaveTextContent('PHP 8')
      expect(primarySection).toHaveTextContent('Laravel')
      expect(primarySection).toHaveTextContent('React')
      expect(primarySection).toHaveTextContent('Next.js')
    })

    it('shows additional expertise section', () => {
      expect(screen.getByText('Additional Expertise')).toBeInTheDocument()
      // Check within the additional expertise section
      const expertiseSection = screen.getByText('Additional Expertise').closest('div')
      expect(expertiseSection).toHaveTextContent('Vue.js')
      expect(expertiseSection).toHaveTextContent('Angular')
      expect(expertiseSection).toHaveTextContent('MySQL')
      expect(expertiseSection).toHaveTextContent('Docker')
      expect(expertiseSection).toHaveTextContent('AWS')
    })
  })

  describe('Project Highlights Section', () => {
    it('renders featured work section heading', () => {
      const heading = screen.getByRole('heading', { level: 2, name: /recent work & progress/i })
      expect(heading).toBeInTheDocument()
    })

    it('displays portfolio development progress card', () => {
      expect(screen.getByText('Portfolio Development')).toBeInTheDocument()
      expect(screen.getByText('Phase 1: Foundation & Scaffold — Complete ✅')).toBeInTheDocument()
      expect(screen.getByText('Next.js 15 + TypeScript Foundation')).toBeInTheDocument()
      expect(screen.getByText('Tailwind CSS Design System')).toBeInTheDocument()
      expect(screen.getByText('🚀 Ready for Phase 2: Core Pages & Content')).toBeInTheDocument()
    })

    it('shows featured case studies card', () => {
      expect(screen.getByText('Featured Case Studies')).toBeInTheDocument()
      expect(screen.getByText('Promenade POS Integration')).toBeInTheDocument()
      expect(screen.getByText('LexisNexis Risk Platform')).toBeInTheDocument()
    })

    it('displays case study details with technology badges', () => {
      // Promenade POS project details
      expect(screen.getByText(/GraphQL APIs, Stripe reader integration/)).toBeInTheDocument()
      expect(screen.getByText('Enterprise')).toBeInTheDocument()

      // LexisNexis project details
      expect(screen.getByText(/Government fraud detection system/)).toBeInTheDocument()
      expect(screen.getByText('Government')).toBeInTheDocument()
    })

    it('includes View Detailed Case Studies CTA button', () => {
      const detailedButton = screen.getByRole('link', { name: /view detailed case studies/i })
      expect(detailedButton).toBeInTheDocument()
      expect(detailedButton).toHaveAttribute('href', '/case-studies/test-mdx')
    })
  })

  describe('Responsive Design Classes', () => {
    it('has responsive typography classes', () => {
      const mainHeading = screen.getByRole('heading', { level: 1 })
      expect(mainHeading).toHaveClass('text-5xl', 'md:text-6xl', 'lg:text-7xl', 'xl:text-8xl')
    })

    it('includes responsive layout classes', () => {
      const container = screen.getByText('Steven Gonzalez').closest('div[class*="max-w-7xl"]')
      expect(container).toHaveClass('max-w-7xl', 'mx-auto')
    })
  })

  describe('Theme Support', () => {
    it('includes dark mode classes', () => {
      const gradientBg = screen.getByText('Steven Gonzalez').closest('section')?.querySelector('[class*="dark:from-primary-900"]')
      expect(gradientBg).toBeInTheDocument()
    })

    it('has theme-aware text colors', () => {
      const subtitle = screen.getByText('Senior Full-Stack Engineer')
      expect(subtitle).toHaveClass('text-gray-700', 'dark:text-gray-300')
    })
  })
})