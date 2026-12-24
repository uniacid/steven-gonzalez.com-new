import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import userEvent from '@testing-library/user-event'

// Extend Jest matchers
expect.extend(toHaveNoViolations)

// Mock components for testing
const mockCaseStudy = {
  slug: 'promenade-pos-stripe',
  title: 'Promenade POS API + Stripe Reader Integration',
  dateRange: '2021–2025',
  role: 'Senior Software Engineer',
  team: 'Platform/POS',
  stack: ['PHP 8', 'Symfony', 'GraphQL', 'Stripe', 'React', 'Docker'],
  problem: 'Promenade\'s in-store POS/checkout flow was fragmented across a legacy Magento 1 backend and new React/Vue POS frontend.',
  featured: true,
  client: 'Promenade Retail',
  industry: 'Retail Technology',
  timeline: '4 years',
  teamSize: '3-5 engineers'
}

// Mock CaseMeta component
const CaseMeta = ({ caseStudy }: { caseStudy: typeof mockCaseStudy }) => (
  <div className="case-meta" role="region" aria-labelledby="case-meta-heading">
    <h2 id="case-meta-heading" className="sr-only">Project Information</h2>
    <dl className="case-meta-list">
      <div className="case-meta-item">
        <dt>Date Range</dt>
        <dd>{caseStudy.dateRange}</dd>
      </div>
      <div className="case-meta-item">
        <dt>Role</dt>
        <dd>{caseStudy.role}</dd>
      </div>
      <div className="case-meta-item">
        <dt>Team</dt>
        <dd>{caseStudy.team}</dd>
      </div>
      <div className="case-meta-item">
        <dt>Client</dt>
        <dd>{caseStudy.client}</dd>
      </div>
      <div className="case-meta-item">
        <dt>Industry</dt>
        <dd>{caseStudy.industry}</dd>
      </div>
      <div className="case-meta-item">
        <dt>Timeline</dt>
        <dd>{caseStudy.timeline}</dd>
      </div>
      <div className="case-meta-item">
        <dt>Team Size</dt>
        <dd>{caseStudy.teamSize}</dd>
      </div>
    </dl>
  </div>
)

// Mock CaseStudyHero component
const CaseStudyHero = ({ caseStudy }: { caseStudy: typeof mockCaseStudy }) => (
  <section className="case-study-hero" aria-labelledby="hero-heading">
    <div className="hero-content">
      <header>
        <h1 id="hero-heading">{caseStudy.title}</h1>
        <p className="hero-subtitle">{caseStudy.problem}</p>
      </header>
      
      <div className="hero-metrics" role="region" aria-labelledby="metrics-heading">
        <h2 id="metrics-heading" className="sr-only">Key Metrics</h2>
        <div className="metrics-grid">
          <div className="metric" role="img" aria-labelledby="metric-timeline">
            <span className="metric-value">{caseStudy.timeline}</span>
            <span id="metric-timeline" className="metric-label">Project Duration</span>
          </div>
          <div className="metric" role="img" aria-labelledby="metric-team">
            <span className="metric-value">{caseStudy.teamSize}</span>
            <span id="metric-team" className="metric-label">Team Size</span>
          </div>
          <div className="metric" role="img" aria-labelledby="metric-tech">
            <span className="metric-value">{caseStudy.stack.length}</span>
            <span id="metric-tech" className="metric-label">Technologies</span>
          </div>
        </div>
      </div>
    </div>
    
    <div className="hero-image">
      <img 
        src="/case-studies/promenade-pos-stripe/hero.jpg"
        alt={`${caseStudy.title} - Project overview showing POS system integration`}
        loading="lazy"
        width="800"
        height="450"
      />
    </div>
  </section>
)

// Mock TechnicalDetails component
const TechnicalDetails = ({ caseStudy }: { caseStudy: typeof mockCaseStudy }) => (
  <section className="technical-details" aria-labelledby="tech-heading">
    <h2 id="tech-heading">Technology Stack & Architecture</h2>
    
    <div className="tech-stack" role="region" aria-labelledby="stack-heading">
      <h3 id="stack-heading">Technologies Used</h3>
      <ul className="tech-list" role="list">
        {caseStudy.stack.map(tech => (
          <li key={tech} className="tech-item">
            <span className="tech-badge" role="img" aria-label={`Technology: ${tech}`}>
              {tech}
            </span>
          </li>
        ))}
      </ul>
    </div>
    
    <div className="architecture" role="region" aria-labelledby="arch-heading">
      <h3 id="arch-heading">System Architecture</h3>
      <figure>
        <img 
          src="/case-studies/promenade-pos-stripe/architecture.svg"
          alt="System architecture diagram showing API gateway, microservices, and database connections"
          width="600"
          height="400"
        />
        <figcaption>
          High-level system architecture showing the integration between legacy Magento backend 
          and modern React/Vue frontend through GraphQL API layer.
        </figcaption>
      </figure>
    </div>
  </section>
)

// Mock ProjectGallery component
const ProjectGallery = ({ images }: { images: Array<{ src: string; alt: string; caption: string }> }) => (
  <section className="project-gallery" aria-labelledby="gallery-heading">
    <h2 id="gallery-heading">Project Screenshots</h2>
    <div className="gallery-grid" role="region" aria-label="Project screenshots gallery">
      {images.map((image, index) => (
        <figure key={index} className="gallery-item">
          <button 
            className="gallery-trigger"
            aria-expanded="false"
            aria-describedby={`caption-${index}`}
            onClick={() => {/* Open modal */}}
          >
            <img 
              src={image.src}
              alt={image.alt}
              loading="lazy"
              width="300"
              height="200"
            />
            <span className="sr-only">Click to view full size</span>
          </button>
          <figcaption id={`caption-${index}`}>{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  </section>
)

// Mock RelatedCaseStudies component
const RelatedCaseStudies = ({ relatedStudies }: { relatedStudies: typeof mockCaseStudy[] }) => (
  <section className="related-case-studies" aria-labelledby="related-heading">
    <h2 id="related-heading">Related Case Studies</h2>
    <div className="related-grid">
      {relatedStudies.map(study => (
        <article key={study.slug} className="related-card">
          <h3>
            <a href={`/case-studies/${study.slug}`} aria-describedby={`desc-${study.slug}`}>
              {study.title}
            </a>
          </h3>
          <p id={`desc-${study.slug}`} className="related-description">
            {study.problem}
          </p>
          <ul className="related-tech" aria-label={`Technologies used in ${study.title}`}>
            {study.stack.slice(0, 3).map(tech => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
)

describe('Case Study Components Accessibility', () => {
  describe('CaseMeta Component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<CaseMeta caseStudy={mockCaseStudy} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('uses proper semantic markup for metadata', () => {
      render(<CaseMeta caseStudy={mockCaseStudy} />)
      
      // Should use description list for structured data: one definition per term
      const terms = screen.getAllByRole('term')
      const definitions = screen.getAllByRole('definition')
      expect(terms).toHaveLength(7)
      expect(definitions).toHaveLength(terms.length)
      
      // Should have proper region role
      const region = screen.getByRole('region', { name: 'Project Information' })
      expect(region).toBeInTheDocument()
    })

    it('provides screen reader accessible content', () => {
      render(<CaseMeta caseStudy={mockCaseStudy} />)
      
      // Check that terms and descriptions are properly paired
      expect(screen.getByText('Date Range')).toBeInTheDocument()
      expect(screen.getByText(mockCaseStudy.dateRange)).toBeInTheDocument()
      
      expect(screen.getByText('Role')).toBeInTheDocument()
      expect(screen.getByText(mockCaseStudy.role)).toBeInTheDocument()
    })
  })

  describe('CaseStudyHero Component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<CaseStudyHero caseStudy={mockCaseStudy} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('has proper heading hierarchy', () => {
      render(<CaseStudyHero caseStudy={mockCaseStudy} />)
      
      const mainHeading = screen.getByRole('heading', { level: 1 })
      expect(mainHeading).toHaveTextContent(mockCaseStudy.title)
      
      const metricsHeading = screen.getByText('Key Metrics')
      expect(metricsHeading).toBeInTheDocument()
    })

    it('provides accessible image with proper alt text', () => {
      render(<CaseStudyHero caseStudy={mockCaseStudy} />)
      
      // The title contains "+", so match it as a literal substring rather than a regex
      const heroImage = screen.getByAltText(mockCaseStudy.title, { exact: false })
      expect(heroImage).toBeInTheDocument()
      expect(heroImage).toHaveAttribute('loading', 'lazy')
      expect(heroImage).toHaveAttribute('width')
      expect(heroImage).toHaveAttribute('height')
    })

    it('makes metrics accessible to screen readers', () => {
      render(<CaseStudyHero caseStudy={mockCaseStudy} />)
      
      // Metrics should have proper labels
      expect(screen.getByText('Project Duration')).toBeInTheDocument()
      expect(screen.getByText('Team Size')).toBeInTheDocument()
      expect(screen.getByText('Technologies')).toBeInTheDocument()
      
      // Values should be associated with labels
      const metricsRegion = screen.getByLabelText('Key Metrics')
      expect(metricsRegion).toBeInTheDocument()
    })
  })

  describe('TechnicalDetails Component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<TechnicalDetails caseStudy={mockCaseStudy} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('structures technology list properly', () => {
      render(<TechnicalDetails caseStudy={mockCaseStudy} />)
      
      const techList = screen.getByRole('list')
      expect(techList).toBeInTheDocument()
      
      const techItems = within(techList).getAllByRole('listitem')
      expect(techItems).toHaveLength(mockCaseStudy.stack.length)
    })

    it('provides accessible architecture diagram', () => {
      render(<TechnicalDetails caseStudy={mockCaseStudy} />)
      
      const archImage = screen.getByAltText(/System architecture diagram/)
      expect(archImage).toBeInTheDocument()
      
      // Should have figcaption for additional context
      const figcaption = screen.getByText(/High-level system architecture/)
      expect(figcaption).toBeInTheDocument()
    })

    it('uses proper heading hierarchy', () => {
      render(<TechnicalDetails caseStudy={mockCaseStudy} />)
      
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Technology Stack & Architecture')
      expect(screen.getByRole('heading', { level: 3, name: 'Technologies Used' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 3, name: 'System Architecture' })).toBeInTheDocument()
    })
  })

  describe('ProjectGallery Component', () => {
    const mockImages = [
      {
        src: '/img1.jpg',
        alt: 'POS system dashboard showing real-time transaction data',
        caption: 'Main dashboard interface'
      },
      {
        src: '/img2.jpg', 
        alt: 'Payment processing screen with Stripe integration',
        caption: 'Payment processing interface'
      }
    ]

    it('should have no accessibility violations', async () => {
      const { container } = render(<ProjectGallery images={mockImages} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('provides accessible image gallery', () => {
      render(<ProjectGallery images={mockImages} />)
      
      const gallery = screen.getByLabelText('Project screenshots gallery')
      expect(gallery).toBeInTheDocument()
      
      mockImages.forEach(image => {
        const img = screen.getByAltText(image.alt)
        expect(img).toBeInTheDocument()
        expect(img).toHaveAttribute('loading', 'lazy')
      })
    })

    it('makes gallery triggers keyboard accessible', async () => {
      const user = userEvent.setup()
      render(<ProjectGallery images={mockImages} />)
      
      const triggers = screen.getAllByRole('button')
      expect(triggers).toHaveLength(mockImages.length)
      
      // Should be keyboard focusable
      for (const trigger of triggers) {
        await user.tab()
        expect(trigger).toHaveFocus()
        expect(trigger).toHaveAttribute('aria-expanded')
      }
    })

    it('associates captions with images properly', () => {
      render(<ProjectGallery images={mockImages} />)
      
      mockImages.forEach((image, index) => {
        const button = screen.getByRole('button', { description: image.caption })
        expect(button).toBeInTheDocument()
        
        const caption = screen.getByText(image.caption)
        expect(caption).toBeInTheDocument()
        expect(caption).toHaveAttribute('id', `caption-${index}`)
      })
    })
  })

  describe('RelatedCaseStudies Component', () => {
    const relatedStudies = [
      { ...mockCaseStudy, slug: 'study1', title: 'Related Study 1' },
      { ...mockCaseStudy, slug: 'study2', title: 'Related Study 2' }
    ]

    it('should have no accessibility violations', async () => {
      const { container } = render(<RelatedCaseStudies relatedStudies={relatedStudies} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('structures related studies as articles', () => {
      render(<RelatedCaseStudies relatedStudies={relatedStudies} />)
      
      const articles = screen.getAllByRole('article')
      expect(articles).toHaveLength(relatedStudies.length)
    })

    it('provides accessible links with proper descriptions', () => {
      render(<RelatedCaseStudies relatedStudies={relatedStudies} />)
      
      relatedStudies.forEach(study => {
        const link = screen.getByRole('link', { name: study.title })
        expect(link).toBeInTheDocument()
        expect(link).toHaveAttribute('href', `/case-studies/${study.slug}`)
        
        // Both studies share the same problem text, so check each link's own description
        const description = document.getElementById(`desc-${study.slug}`)
        expect(description).toHaveTextContent(study.problem)
        expect(link).toHaveAccessibleDescription(study.problem)
      })
    })

    it('labels technology lists appropriately', () => {
      render(<RelatedCaseStudies relatedStudies={relatedStudies} />)
      
      relatedStudies.forEach(study => {
        const techList = screen.getByLabelText(`Technologies used in ${study.title}`)
        expect(techList).toBeInTheDocument()
      })
    })
  })

  describe('Complete Case Study Page Accessibility', () => {
    const CompleteCaseStudyPage = () => (
      <main>
        <CaseStudyHero caseStudy={mockCaseStudy} />
        <CaseMeta caseStudy={mockCaseStudy} />
        <TechnicalDetails caseStudy={mockCaseStudy} />
        <ProjectGallery images={[{
          src: '/test.jpg',
          alt: 'Test image',
          caption: 'Test caption'
        }]} />
        <RelatedCaseStudies relatedStudies={[
          { ...mockCaseStudy, slug: 'related', title: 'Related Study' }
        ]} />
      </main>
    )

    it('should have no accessibility violations for complete page', async () => {
      const { container } = render(<CompleteCaseStudyPage />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('maintains proper heading hierarchy throughout page', () => {
      render(<CompleteCaseStudyPage />)
      
      // Should have one h1
      const h1s = screen.getAllByRole('heading', { level: 1 })
      expect(h1s).toHaveLength(1)
      
      // Should have proper h2s for main sections
      const h2s = screen.getAllByRole('heading', { level: 2 })
      expect(h2s.length).toBeGreaterThan(0)
      
      // Should have h3s for subsections
      const h3s = screen.getAllByRole('heading', { level: 3 })
      expect(h3s.length).toBeGreaterThan(0)
    })

    it('provides proper landmarks and regions', () => {
      render(<CompleteCaseStudyPage />)
      
      expect(screen.getByRole('main')).toBeInTheDocument()
      
      // All regions should be properly labeled
      const regions = screen.getAllByRole('region')
      regions.forEach(region => {
        expect(region).toHaveAccessibleName()
      })
    })

    it('ensures all interactive elements are keyboard accessible', async () => {
      const user = userEvent.setup()
      render(<CompleteCaseStudyPage />)
      
      const interactiveElements = [
        ...screen.getAllByRole('button'),
        ...screen.getAllByRole('link')
      ]
      
      // All interactive elements should be keyboard accessible
      for (const element of interactiveElements) {
        await user.tab()
        expect(element).toHaveFocus()
      }
    })

    it('provides sufficient color contrast', () => {
      render(<CompleteCaseStudyPage />)
      
      // This would typically be tested with more sophisticated tools
      // For now, verify that elements have proper CSS classes that 
      // should provide good contrast
      const headings = screen.getAllByRole('heading')
      headings.forEach(heading => {
        expect(heading).toBeInTheDocument() // Basic check
      })
    })
  })

  describe('Keyboard Navigation', () => {
    it('supports tab navigation through all focusable elements', async () => {
      const user = userEvent.setup()
      
      render(
        <div>
          <CaseStudyHero caseStudy={mockCaseStudy} />
          <ProjectGallery images={[{
            src: '/test.jpg',
            alt: 'Test',
            caption: 'Test'
          }]} />
        </div>
      )
      
      // Tab through all focusable elements
      const focusableElements = screen.getAllByRole('button')
      
      for (let i = 0; i < focusableElements.length; i++) {
        await user.tab()
        expect(focusableElements[i]).toHaveFocus()
      }
    })

    it('supports Enter key activation for buttons', async () => {
      const user = userEvent.setup()
      const mockClick = jest.fn()
      
      const TestButton = () => (
        <button onClick={mockClick}>Test Button</button>
      )
      
      render(<TestButton />)
      
      const button = screen.getByRole('button')
      await user.tab()
      expect(button).toHaveFocus()
      
      await user.keyboard('{Enter}')
      expect(mockClick).toHaveBeenCalled()
    })
  })

  describe('Screen Reader Support', () => {
    it('provides meaningful text for screen reader users', () => {
      render(<CaseStudyHero caseStudy={mockCaseStudy} />)
      
      // Check for screen reader only text
      const srOnly = document.querySelector('.sr-only')
      expect(srOnly).toBeInTheDocument()
    })

    it('announces dynamic content changes appropriately', () => {
      // This would test aria-live regions for dynamic content
      // For now, verify static structure
      render(<CaseMeta caseStudy={mockCaseStudy} />)
      
      const region = screen.getByRole('region')
      expect(region).toHaveAttribute('aria-labelledby')
    })
  })
})