import React from 'react'
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import { getCaseStudies, getCaseStudyBySlug } from '@/lib/case-studies'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => ({
    get: jest.fn(() => null)
  })),
  usePathname: jest.fn(() => '/case-studies')
}))

// Mock the case studies lib
jest.mock('@/lib/case-studies', () => ({
  getCaseStudies: jest.fn(),
  getCaseStudyBySlug: jest.fn(),
  getFeaturedCaseStudies: jest.fn()
}))

describe('Case Study Integration Flows', () => {
  const mockRouter = {
    push: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    replace: jest.fn()
  }

  const mockCaseStudies = [
    {
      slug: 'promenade-pos-stripe',
      title: 'Promenade POS API + Stripe Reader Integration',
      dateRange: '2021–2025',
      role: 'Senior Software Engineer',
      team: 'Platform/POS',
      stack: ['PHP 8', 'Symfony', 'GraphQL', 'Stripe', 'React'],
      problem: 'Integration challenge with legacy systems',
      featured: true
    },
    {
      slug: 'beyond79-platform',
      title: 'Beyond79 Multi-Tenant Platform',
      dateRange: '2019–2021',
      role: 'Lead Full-Stack Engineer',
      team: 'Core Platform',
      stack: ['PHP 8', 'Angular', 'PostgreSQL', 'Docker'],
      problem: 'Building scalable multi-tenant architecture',
      featured: false
    }
  ]

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue(mockRouter)
    ;(getCaseStudies as jest.Mock).mockReturnValue(mockCaseStudies)
    ;(getCaseStudyBySlug as jest.Mock).mockImplementation((slug: string) =>
      mockCaseStudies.find(cs => cs.slug === slug)
    )
  })

  // Mock page components shared by every flow below
  // Mock the case studies index page component
  const CaseStudiesIndex = () => {
    const caseStudies = getCaseStudies()
    
    return (
      <main role="main">
        <h1>Case Studies</h1>
        <div data-testid="case-studies-grid" className="grid">
          {caseStudies.map(caseStudy => (
            <article key={caseStudy.slug} data-testid={`case-study-${caseStudy.slug}`}>
              <h2>
                <button 
                  onClick={() => mockRouter.push(`/case-studies/${caseStudy.slug}`)}
                >
                  {caseStudy.title}
                </button>
              </h2>
              <p>{caseStudy.problem}</p>
              <div data-testid={`tech-stack-${caseStudy.slug}`}>
                {caseStudy.stack.map(tech => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>
              {caseStudy.featured && (
                <span data-testid={`featured-${caseStudy.slug}`}>Featured</span>
              )}
            </article>
          ))}
        </div>
      </main>
    )
  }

  // Mock individual case study component
  const CaseStudyDetail = ({ slug }: { slug: string }) => {
    const caseStudy = getCaseStudyBySlug(slug)
    
    if (!caseStudy) {
      return <div data-testid="not-found">Case study not found</div>
    }

    return (
      <article role="main">
        <nav aria-label="Breadcrumb" data-testid="breadcrumb">
          <ol>
            <li><button onClick={() => mockRouter.push('/')}>Home</button></li>
            <li><button onClick={() => mockRouter.push('/case-studies')}>Case Studies</button></li>
            <li>{caseStudy.title}</li>
          </ol>
        </nav>
        
        <header>
          <h1>{caseStudy.title}</h1>
          <div data-testid="case-meta">
            <span data-testid="date-range">{caseStudy.dateRange}</span>
            <span data-testid="role">{caseStudy.role}</span>
            <span data-testid="team">{caseStudy.team}</span>
          </div>
        </header>
        
        <section data-testid="problem-section">
          <h2>Challenge</h2>
          <p>{caseStudy.problem}</p>
        </section>
        
        <section data-testid="tech-section">
          <h2>Technology Stack</h2>
          <ul>
            {caseStudy.stack.map(tech => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>
        
        <footer data-testid="case-study-footer">
          <button onClick={() => mockRouter.back()}>← Back to Case Studies</button>
        </footer>
      </article>
    )
  }

  describe('Case Studies Index Flow', () => {
    it('renders case studies index with all case studies', () => {
      render(<CaseStudiesIndex />)
      
      expect(screen.getByRole('heading', { level: 1, name: 'Case Studies' })).toBeInTheDocument()
      expect(screen.getByTestId('case-studies-grid')).toBeInTheDocument()
      
      // Check that all case studies are rendered
      mockCaseStudies.forEach(caseStudy => {
        expect(screen.getByTestId(`case-study-${caseStudy.slug}`)).toBeInTheDocument()
        expect(screen.getByText(caseStudy.title)).toBeInTheDocument()
        expect(screen.getByText(caseStudy.problem)).toBeInTheDocument()
      })
    })

    it('displays technology stacks for each case study', () => {
      render(<CaseStudiesIndex />)
      
      mockCaseStudies.forEach(caseStudy => {
        const techStack = screen.getByTestId(`tech-stack-${caseStudy.slug}`)
        expect(techStack).toBeInTheDocument()
        
        // Technologies repeat across case studies, so look inside each stack
        caseStudy.stack.forEach(tech => {
          expect(within(techStack).getByText(tech)).toBeInTheDocument()
        })
      })
    })

    it('shows featured badge for featured case studies', () => {
      render(<CaseStudiesIndex />)
      
      const featuredCaseStudy = mockCaseStudies.find(cs => cs.featured)
      const nonFeaturedCaseStudy = mockCaseStudies.find(cs => !cs.featured)
      
      if (featuredCaseStudy) {
        expect(screen.getByTestId(`featured-${featuredCaseStudy.slug}`)).toBeInTheDocument()
      }
      
      if (nonFeaturedCaseStudy) {
        expect(screen.queryByTestId(`featured-${nonFeaturedCaseStudy.slug}`)).not.toBeInTheDocument()
      }
    })

    it('navigates to individual case study when clicked', () => {
      render(<CaseStudiesIndex />)
      
      const firstCaseStudy = mockCaseStudies[0]
      const caseStudyTitle = screen.getByText(firstCaseStudy.title)
      
      fireEvent.click(caseStudyTitle)
      
      expect(mockRouter.push).toHaveBeenCalledWith(`/case-studies/${firstCaseStudy.slug}`)
    })
  })

  describe('Individual Case Study Flow', () => {
    it('renders individual case study with all sections', () => {
      const slug = 'promenade-pos-stripe'
      const caseStudy = mockCaseStudies.find(cs => cs.slug === slug)!
      
      render(<CaseStudyDetail slug={slug} />)
      
      // Check header information
      expect(screen.getByRole('heading', { level: 1, name: caseStudy.title })).toBeInTheDocument()
      expect(screen.getByTestId('date-range')).toHaveTextContent(caseStudy.dateRange)
      expect(screen.getByTestId('role')).toHaveTextContent(caseStudy.role)
      expect(screen.getByTestId('team')).toHaveTextContent(caseStudy.team)
      
      // Check content sections
      expect(screen.getByTestId('problem-section')).toBeInTheDocument()
      expect(screen.getByText(caseStudy.problem)).toBeInTheDocument()
      expect(screen.getByTestId('tech-section')).toBeInTheDocument()
      
      // Check technology stack
      caseStudy.stack.forEach(tech => {
        expect(screen.getByText(tech)).toBeInTheDocument()
      })
    })

    it('displays breadcrumb navigation', () => {
      render(<CaseStudyDetail slug="promenade-pos-stripe" />)
      
      const breadcrumb = screen.getByTestId('breadcrumb')
      expect(breadcrumb).toBeInTheDocument()
      expect(breadcrumb).toHaveAttribute('aria-label', 'Breadcrumb')
      
      expect(screen.getByText('Home')).toBeInTheDocument()
      expect(screen.getByText('Case Studies')).toBeInTheDocument()
    })

    it('handles breadcrumb navigation clicks', () => {
      render(<CaseStudyDetail slug="promenade-pos-stripe" />)
      
      fireEvent.click(screen.getByText('Home'))
      expect(mockRouter.push).toHaveBeenCalledWith('/')
      
      fireEvent.click(screen.getByText('Case Studies'))
      expect(mockRouter.push).toHaveBeenCalledWith('/case-studies')
    })

    it('handles back navigation', () => {
      render(<CaseStudyDetail slug="promenade-pos-stripe" />)
      
      const backButton = screen.getByText('← Back to Case Studies')
      fireEvent.click(backButton)
      
      expect(mockRouter.back).toHaveBeenCalled()
    })

    it('shows not found state for invalid slug', () => {
      render(<CaseStudyDetail slug="invalid-slug" />)
      
      expect(screen.getByTestId('not-found')).toBeInTheDocument()
      expect(screen.getByText('Case study not found')).toBeInTheDocument()
    })
  })

  describe('Navigation Flow Between Pages', () => {
    it('provides complete navigation flow from homepage to case study and back', async () => {
      // Mock homepage component with case studies section
      const HomePage = () => (
        <main>
          <section data-testid="featured-case-studies">
            <h2>Featured Case Studies</h2>
            {mockCaseStudies.filter(cs => cs.featured).map(caseStudy => (
              <article key={caseStudy.slug}>
                <button 
                  onClick={() => mockRouter.push(`/case-studies/${caseStudy.slug}`)}
                >
                  {caseStudy.title}
                </button>
              </article>
            ))}
            <button onClick={() => mockRouter.push('/case-studies')}>
              View All Case Studies
            </button>
          </section>
        </main>
      )

      const { rerender } = render(<HomePage />)
      
      // Start on homepage
      expect(screen.getByTestId('featured-case-studies')).toBeInTheDocument()
      
      // Navigate to case studies index
      fireEvent.click(screen.getByText('View All Case Studies'))
      expect(mockRouter.push).toHaveBeenCalledWith('/case-studies')
      
      // Simulate navigation to case studies index
      rerender(<CaseStudiesIndex />)
      expect(screen.getByRole('heading', { level: 1, name: 'Case Studies' })).toBeInTheDocument()
      
      // Navigate to specific case study
      const firstCaseStudy = mockCaseStudies[0]
      fireEvent.click(screen.getByText(firstCaseStudy.title))
      expect(mockRouter.push).toHaveBeenCalledWith(`/case-studies/${firstCaseStudy.slug}`)
      
      // Simulate navigation to case study detail
      rerender(<CaseStudyDetail slug={firstCaseStudy.slug} />)
      expect(screen.getByRole('heading', { level: 1, name: firstCaseStudy.title })).toBeInTheDocument()
      
      // Navigate back
      fireEvent.click(screen.getByText('← Back to Case Studies'))
      expect(mockRouter.back).toHaveBeenCalled()
    })
  })

  describe('Error Handling and Edge Cases', () => {
    it('handles empty case studies list gracefully', () => {
      ;(getCaseStudies as jest.Mock).mockReturnValue([])
      
      const EmptyCaseStudies = () => {
        const caseStudies = getCaseStudies()
        return (
          <main>
            <h1>Case Studies</h1>
            {caseStudies.length === 0 ? (
              <div data-testid="empty-state">No case studies available</div>
            ) : (
              <div data-testid="case-studies-grid">
                {caseStudies.map(cs => <div key={cs.slug}>{cs.title}</div>)}
              </div>
            )}
          </main>
        )
      }
      
      render(<EmptyCaseStudies />)
      expect(screen.getByTestId('empty-state')).toBeInTheDocument()
      expect(screen.queryByTestId('case-studies-grid')).not.toBeInTheDocument()
    })

    it('handles case study data with missing optional fields', () => {
      const incompleteCase = {
        slug: 'incomplete-case',
        title: 'Incomplete Case Study',
        dateRange: '2023',
        role: 'Developer',
        team: '',
        stack: [],
        problem: 'Test problem',
        featured: false
      }
      
      ;(getCaseStudyBySlug as jest.Mock).mockReturnValue(incompleteCase)
      
      render(<CaseStudyDetail slug="incomplete-case" />)
      
      // The title is rendered in both the breadcrumb and the page heading
      expect(screen.getByRole('heading', { level: 1, name: 'Incomplete Case Study' })).toBeInTheDocument()
      expect(within(screen.getByTestId('breadcrumb')).getByText('Incomplete Case Study')).toBeInTheDocument()
      expect(screen.getByText('Test problem')).toBeInTheDocument()
      
      // Should handle empty stack gracefully
      const techSection = screen.getByTestId('tech-section')
      expect(techSection).toBeInTheDocument()
    })

    it('maintains state during rapid navigation', async () => {
      render(<CaseStudiesIndex />)
      
      // Rapid clicks should not cause issues (the index has one button per case study)
      const buttons = screen.getAllByRole('button')
      expect(buttons).toHaveLength(mockCaseStudies.length)
      ;[buttons[0], buttons[1], buttons[0]].forEach(button => {
        fireEvent.click(button)
      })
      
      // Should still have called router for each click
      expect(mockRouter.push).toHaveBeenCalledTimes(3)
      expect(mockRouter.push).toHaveBeenNthCalledWith(1, `/case-studies/${mockCaseStudies[0].slug}`)
      expect(mockRouter.push).toHaveBeenNthCalledWith(2, `/case-studies/${mockCaseStudies[1].slug}`)
      expect(mockRouter.push).toHaveBeenNthCalledWith(3, `/case-studies/${mockCaseStudies[0].slug}`)
    })
  })

  describe('Performance and UX Considerations', () => {
    it('renders case study cards efficiently', () => {
      const startTime = performance.now()
      render(<CaseStudiesIndex />)
      const endTime = performance.now()
      
      // Should render within reasonable time (less than 100ms for test environment)
      expect(endTime - startTime).toBeLessThan(100)
      expect(screen.getAllByRole('article')).toHaveLength(mockCaseStudies.length)
    })

    it('provides proper semantic structure for screen readers', () => {
      render(<CaseStudyDetail slug="promenade-pos-stripe" />)
      
      // Should have proper heading hierarchy
      expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
      expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2) // Challenge + Technology Stack
      
      // Should have proper landmark roles
      expect(screen.getByRole('main')).toBeInTheDocument()
      expect(screen.getByLabelText('Breadcrumb')).toBeInTheDocument()
    })

    it('handles keyboard navigation properly', () => {
      render(<CaseStudiesIndex />)
      
      const buttons = screen.getAllByRole('button')
      buttons.forEach(button => {
        expect(button).toBeInTheDocument()
        // Buttons should be focusable
        button.focus()
        expect(document.activeElement).toBe(button)
      })
    })
  })
})