import React from 'react'
import { render, screen, within } from '@testing-library/react'
import Home from '@/app/page'
import { getFeaturedCaseStudies } from '@/lib/case-studies'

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
      expect(heading).toHaveClass('font-display', 'font-black', 'tracking-tight')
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
      const description = screen.getByText(/I build scalable web applications, develop robust APIs/)
      expect(description).toBeInTheDocument()
      expect(description).toHaveClass('text-xl', 'md:text-2xl', 'lg:text-3xl')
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
      expect(caseStudiesButton).toHaveAttribute('href', '/case-studies')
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
      expect(heading).toHaveClass('font-display', 'font-bold')
    })

    it('displays primary technology stack', () => {
      expect(screen.getByText('Primary Stack')).toBeInTheDocument()
      // Check within the primary stack section
      const primarySection = screen.getByText('Primary Stack').closest('div')
      const primaryStack = ['PHP', 'Node.js', 'Python', 'JavaScript', 'TypeScript', 'React', 'Angular', 'GraphQL']
      primaryStack.forEach(skill => {
        expect(within(primarySection as HTMLElement).getByText(skill)).toBeInTheDocument()
      })
    })

    it('shows additional expertise section', () => {
      expect(screen.getByText('Additional Expertise')).toBeInTheDocument()
      // Check within the additional expertise section
      const expertiseSection = screen.getByText('Additional Expertise').closest('div')
      const additionalExpertise = [
        'Laravel', 'Symfony', 'Magento', 'Express.js', 'Flask', 'Vue.js', 'Next.js',
        'Redis', 'MySQL', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS'
      ]
      additionalExpertise.forEach(skill => {
        expect(within(expertiseSection as HTMLElement).getByText(skill)).toBeInTheDocument()
      })
    })
  })

  describe('Featured Case Studies Section', () => {
    const featured = getFeaturedCaseStudies()

    it('renders featured case studies section heading', () => {
      const heading = screen.getByRole('heading', { level: 2, name: /featured case studies/i })
      expect(heading).toBeInTheDocument()
    })

    it('shows a card for every featured case study', () => {
      expect(featured.length).toBeGreaterThan(0)
      featured.forEach(caseStudy => {
        const title = screen.getByRole('heading', { level: 3, name: caseStudy.title.replace(' — ', ' - ') })
        expect(title).toBeInTheDocument()
      })
      expect(screen.getAllByRole('link', { name: /view case study/i })).toHaveLength(featured.length)
    })

    it('displays case study details with category and technology badges', () => {
      // Promenade POS project details
      expect(screen.getByText(/in-store POS\/checkout flow was fragmented/)).toBeInTheDocument()
      expect(screen.getByText('Enterprise')).toBeInTheDocument()

      // LexisNexis project details
      expect(screen.getByText(/Government fraud and risk platforms required new feature delivery/)).toBeInTheDocument()
      expect(screen.getByText('Government')).toBeInTheDocument()

      // Each card shows its first four technologies and counts the rest
      featured.forEach(caseStudy => {
        const card = screen
          .getByRole('heading', { level: 3, name: caseStudy.title.replace(' — ', ' - ') })
          .closest('div.group') as HTMLElement
        caseStudy.stack.slice(0, 4).forEach(tech => {
          expect(within(card).getByText(tech)).toBeInTheDocument()
        })
        if (caseStudy.stack.length > 4) {
          expect(within(card).getByText(`+${caseStudy.stack.length - 4} more`)).toBeInTheDocument()
        }
      })
    })

    it('links each featured card to its case study page', () => {
      featured.forEach(caseStudy => {
        const card = screen
          .getByRole('heading', { level: 3, name: caseStudy.title.replace(' — ', ' - ') })
          .closest('div.group') as HTMLElement
        expect(within(card).getByRole('link', { name: /view case study/i }))
          .toHaveAttribute('href', `/case-studies/${caseStudy.slug}`)
      })
    })

    it('includes the Explore All Projects card with View All Case Studies CTA button', () => {
      expect(screen.getByRole('heading', { level: 3, name: 'Explore All Projects' })).toBeInTheDocument()

      const allCaseStudiesButton = screen.getByRole('link', { name: /view all case studies/i })
      expect(allCaseStudiesButton).toBeInTheDocument()
      expect(allCaseStudiesButton).toHaveAttribute('href', '/case-studies')

      const experienceButton = screen.getByRole('link', { name: /view experience/i })
      expect(experienceButton).toHaveAttribute('href', '/experience')
    })
  })

  describe('Responsive Design Classes', () => {
    it('has responsive typography classes', () => {
      const mainHeading = screen.getByRole('heading', { level: 1 })
      expect(mainHeading).toHaveClass('text-6xl', 'md:text-7xl', 'lg:text-8xl', 'xl:text-9xl')
    })

    it('includes responsive layout classes', () => {
      const container = screen.getByText('Steven Gonzalez').closest('div[class*="max-w-7xl"]')
      expect(container).toHaveClass('max-w-7xl', 'mx-auto')
    })
  })

  describe('Theme Support', () => {
    it('includes dark mode classes', () => {
      const heroSection = screen.getByText('Steven Gonzalez').closest('section')
      expect(heroSection?.querySelector('[class*="dark:border-neutral-800"]')).toBeInTheDocument()
      expect(heroSection?.querySelector('[class*="dark:text-primary-400"]')).toBeInTheDocument()
    })

    it('has theme-aware text colors', () => {
      // The gradient text utilities carry their own dark variants in globals.css
      const subtitle = screen.getByText('Senior Full-Stack Engineer')
      expect(subtitle).toHaveClass('text-gradient-accent')

      const description = screen.getByText(/I build scalable web applications/)
      expect(description).toHaveClass('text-neutral-600', 'dark:text-neutral-400')
    })
  })
})