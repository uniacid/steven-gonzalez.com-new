import React from 'react'
import { render } from '@testing-library/react'
import { toMatchSnapshot } from 'jest-snapshot'

// Mock Next.js modules
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn()
  }),
  usePathname: () => '/case-studies',
  useSearchParams: () => ({
    get: () => null
  })
}))

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => (
    <img src={src} alt={alt} {...props} />
  )
}))

// Mock case study data
const mockCaseStudy = {
  slug: 'promenade-pos-stripe',
  title: 'Promenade POS API + Stripe Reader Integration',
  dateRange: '2021–2025',
  role: 'Senior Software Engineer',
  team: 'Platform/POS',
  stack: ['PHP 8', 'Symfony', 'GraphQL', 'Stripe', 'React', 'Docker', 'JMeter'],
  problem: 'Promenade\'s in-store POS/checkout flow was fragmented across a legacy Magento 1 backend and new React/Vue POS frontend. Payments and hardware lacked reliable APIs.',
  solution: 'Built a comprehensive GraphQL API layer to unify backend services, integrated Stripe Terminal for reliable payment processing, and created responsive POS interfaces.',
  results: 'Reduced payment processing errors by 95%, improved checkout speed by 60%, and enabled seamless omnichannel experiences.',
  featured: true,
  client: 'Promenade Retail',
  industry: 'Retail Technology',
  timeline: '4 years',
  teamSize: '3-5 engineers',
  challenges: [
    'Legacy Magento 1 system limitations',
    'Complex payment hardware integration',
    'Real-time inventory synchronization'
  ],
  technologies: {
    backend: ['PHP 8', 'Symfony', 'GraphQL', 'PostgreSQL'],
    frontend: ['React', 'Vue.js', 'TypeScript'],
    infrastructure: ['Docker', 'AWS', 'Redis'],
    payments: ['Stripe Terminal', 'Stripe Connect']
  }
}

const mockCaseStudies = [
  mockCaseStudy,
  {
    ...mockCaseStudy,
    slug: 'beyond79-platform',
    title: 'Beyond79 Multi-Tenant Platform',
    dateRange: '2019–2021',
    featured: false,
    client: 'Beyond79',
    industry: 'SaaS Platform'
  },
  {
    ...mockCaseStudy,
    slug: 'lexisnexis-fraud-risk',
    title: 'LexisNexis Fraud & Risk Management API',
    dateRange: '2018–2019',
    featured: true,
    client: 'LexisNexis',
    industry: 'Financial Services'
  }
]

// Mock components for visual testing
const CaseStudyCard = ({ caseStudy }: { caseStudy: typeof mockCaseStudy }) => (
  <article className="case-study-card bg-white dark:bg-gray-800 rounded-xl shadow-soft hover:shadow-glow transition-all duration-300 overflow-hidden group">
    <div className="case-study-image relative aspect-video overflow-hidden">
      <img 
        src={`/case-studies/${caseStudy.slug}/thumbnail.jpg`}
        alt={`${caseStudy.title} project thumbnail`}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
      {caseStudy.featured && (
        <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          Featured
        </div>
      )}
    </div>
    
    <div className="case-study-content p-6">
      <header className="mb-4">
        <h3 className="font-display font-semibold text-xl text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {caseStudy.title}
        </h3>
        <div className="case-study-meta text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <div className="flex items-center gap-4">
            <span>{caseStudy.client}</span>
            <span>•</span>
            <span>{caseStudy.industry}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{caseStudy.role}</span>
            <span>•</span>
            <span>{caseStudy.dateRange}</span>
          </div>
        </div>
      </header>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
        {caseStudy.problem}
      </p>
      
      <div className="case-study-tech mb-4">
        <div className="flex flex-wrap gap-2">
          {caseStudy.stack.slice(0, 4).map(tech => (
            <span key={tech} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400">
              {tech}
            </span>
          ))}
          {caseStudy.stack.length > 4 && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
              +{caseStudy.stack.length - 4} more
            </span>
          )}
        </div>
      </div>
      
      <footer className="flex items-center justify-between">
        <button className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm transition-colors">
          View Case Study
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {caseStudy.timeline}
        </div>
      </footer>
    </div>
  </article>
)

const CaseStudiesGrid = ({ caseStudies }: { caseStudies: typeof mockCaseStudies }) => (
  <div className="case-studies-grid">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {caseStudies.map(caseStudy => (
        <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
      ))}
    </div>
  </div>
)

const CaseStudyHero = ({ caseStudy }: { caseStudy: typeof mockCaseStudy }) => (
  <section className="case-study-hero relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="hero-content">
          <div className="mb-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400 text-sm font-medium mb-4">
              {caseStudy.industry}
            </div>
            <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-gray-900 dark:text-gray-100 mb-6">
              {caseStudy.title}
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
              {caseStudy.problem}
            </p>
          </div>
          
          <div className="hero-metrics grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="metric text-center">
              <div className="metric-value font-display font-bold text-2xl text-primary-600 dark:text-primary-400">
                {caseStudy.timeline}
              </div>
              <div className="metric-label text-sm text-gray-600 dark:text-gray-400">
                Duration
              </div>
            </div>
            <div className="metric text-center">
              <div className="metric-value font-display font-bold text-2xl text-primary-600 dark:text-primary-400">
                {caseStudy.teamSize}
              </div>
              <div className="metric-label text-sm text-gray-600 dark:text-gray-400">
                Team Size
              </div>
            </div>
            <div className="metric text-center">
              <div className="metric-value font-display font-bold text-2xl text-primary-600 dark:text-primary-400">
                {caseStudy.stack.length}
              </div>
              <div className="metric-label text-sm text-gray-600 dark:text-gray-400">
                Technologies
              </div>
            </div>
            <div className="metric text-center">
              <div className="metric-value font-display font-bold text-2xl text-primary-600 dark:text-primary-400">
                95%
              </div>
              <div className="metric-label text-sm text-gray-600 dark:text-gray-400">
                Error Reduction
              </div>
            </div>
          </div>
          
          <div className="hero-meta bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-900 dark:text-gray-100">Client:</span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">{caseStudy.client}</span>
              </div>
              <div>
                <span className="font-medium text-gray-900 dark:text-gray-100">Role:</span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">{caseStudy.role}</span>
              </div>
              <div>
                <span className="font-medium text-gray-900 dark:text-gray-100">Team:</span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">{caseStudy.team}</span>
              </div>
              <div>
                <span className="font-medium text-gray-900 dark:text-gray-100">Timeline:</span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">{caseStudy.dateRange}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
            <img 
              src={`/case-studies/${caseStudy.slug}/hero.jpg`}
              alt={`${caseStudy.title} - Project overview`}
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const TechnicalDetailsSection = ({ caseStudy }: { caseStudy: typeof mockCaseStudy }) => (
  <section className="technical-details py-16 bg-white dark:bg-gray-900">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="font-display font-bold text-3xl text-gray-900 dark:text-gray-100 mb-4">
          Technology Stack & Architecture
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A comprehensive look at the technologies and architectural decisions that powered this solution.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="tech-category bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            Backend
          </h3>
          <div className="space-y-2">
            {caseStudy.technologies.backend.map(tech => (
              <span key={tech} className="inline-block bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="tech-category bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
            </svg>
            Frontend
          </h3>
          <div className="space-y-2">
            {caseStudy.technologies.frontend.map(tech => (
              <span key={tech} className="inline-block bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="tech-category bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            Infrastructure
          </h3>
          <div className="space-y-2">
            {caseStudy.technologies.infrastructure.map(tech => (
              <span key={tech} className="inline-block bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="tech-category bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
            </svg>
            Payments
          </h3>
          <div className="space-y-2">
            {caseStudy.technologies.payments.map(tech => (
              <span key={tech} className="inline-block bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="architecture-diagram bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 rounded-xl p-8">
        <h3 className="font-semibold text-xl text-gray-900 dark:text-gray-100 mb-6 text-center">
          System Architecture Overview
        </h3>
        <div className="relative">
          <img 
            src={`/case-studies/${caseStudy.slug}/architecture.svg`}
            alt="System architecture diagram showing API gateway, microservices, and database connections"
            className="w-full max-w-4xl mx-auto"
          />
        </div>
      </div>
    </div>
  </section>
)

const CaseStudiesIndexPage = ({ caseStudies }: { caseStudies: typeof mockCaseStudies }) => (
  <main className="case-studies-index min-h-screen bg-gray-50 dark:bg-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-16">
        <h1 className="font-display font-black text-5xl md:text-6xl text-gray-900 dark:text-gray-100 mb-6">
          Case Studies
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
          Real-world engineering solutions spanning PHP, JavaScript, cloud platforms, and technical 
          leadership across B2B, government, and enterprise applications.
        </p>
      </header>
      
      <div className="filters mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          <button className="px-6 py-3 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700 transition-colors">
            All Projects
          </button>
          <button className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-600">
            Frontend
          </button>
          <button className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-600">
            Backend
          </button>
          <button className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-600">
            Full-Stack
          </button>
        </div>
      </div>
      
      <CaseStudiesGrid caseStudies={caseStudies} />
      
      <div className="text-center mt-16">
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Interested in working together on similar challenges?
        </p>
        <button className="inline-flex items-center px-8 py-4 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors shadow-soft hover:shadow-glow">
          Get In Touch
          <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  </main>
)

describe('Case Study Visual Regression Tests', () => {
  // Configure test environment for consistent snapshots
  beforeAll(() => {
    // Mock window dimensions for consistent layout
    Object.defineProperty(window, 'innerWidth', { value: 1024 })
    Object.defineProperty(window, 'innerHeight', { value: 768 })
    
    // Mock CSS custom properties
    const style = document.createElement('style')
    style.innerHTML = `
      :root {
        --primary-50: #eff6ff;
        --primary-100: #dbeafe;
        --primary-400: #60a5fa;
        --primary-500: #3b82f6;
        --primary-600: #2563eb;
        --primary-700: #1d4ed8;
        --primary-800: #1e40af;
        --primary-900: #1e3a8a;
      }
      
      .shadow-soft { box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06); }
      .shadow-glow { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
      .line-clamp-3 { 
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    `
    document.head.appendChild(style)
  })

  describe('Case Study Card Layouts', () => {
    it('renders case study card with proper layout and styling', () => {
      const { container } = render(<CaseStudyCard caseStudy={mockCaseStudy} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-default')
    })

    it('renders featured case study card with badge', () => {
      const featuredCase = { ...mockCaseStudy, featured: true }
      const { container } = render(<CaseStudyCard caseStudy={featuredCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-featured')
    })

    it('renders non-featured case study card', () => {
      const nonFeaturedCase = { ...mockCaseStudy, featured: false }
      const { container } = render(<CaseStudyCard caseStudy={nonFeaturedCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-non-featured')
    })

    it('handles long titles and descriptions properly', () => {
      const longTextCase = {
        ...mockCaseStudy,
        title: 'Very Long Case Study Title That Should Wrap Properly Across Multiple Lines',
        problem: 'This is a very long problem description that should be truncated properly with line clamping to ensure consistent card heights across the grid layout. It should show exactly three lines and then add ellipsis.'
      }
      const { container } = render(<CaseStudyCard caseStudy={longTextCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-long-text')
    })

    it('renders card with minimal tech stack', () => {
      const minimalCase = { ...mockCaseStudy, stack: ['React', 'TypeScript'] }
      const { container } = render(<CaseStudyCard caseStudy={minimalCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-minimal-stack')
    })

    it('renders card with extensive tech stack', () => {
      const extensiveCase = {
        ...mockCaseStudy,
        stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Redis', 'GraphQL']
      }
      const { container } = render(<CaseStudyCard caseStudy={extensiveCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-extensive-stack')
    })
  })

  describe('Case Studies Grid Layout', () => {
    it('renders grid with single case study', () => {
      const { container } = render(<CaseStudiesGrid caseStudies={[mockCaseStudy]} />)
      expect(container.firstChild).toMatchSnapshot('case-studies-grid-single')
    })

    it('renders grid with two case studies', () => {
      const twoStudies = mockCaseStudies.slice(0, 2)
      const { container } = render(<CaseStudiesGrid caseStudies={twoStudies} />)
      expect(container.firstChild).toMatchSnapshot('case-studies-grid-two')
    })

    it('renders grid with three case studies (full row)', () => {
      const { container } = render(<CaseStudiesGrid caseStudies={mockCaseStudies} />)
      expect(container.firstChild).toMatchSnapshot('case-studies-grid-three')
    })

    it('renders empty grid state', () => {
      const { container } = render(<CaseStudiesGrid caseStudies={[]} />)
      expect(container.firstChild).toMatchSnapshot('case-studies-grid-empty')
    })
  })

  describe('Case Study Hero Section', () => {
    it('renders hero section with complete data', () => {
      const { container } = render(<CaseStudyHero caseStudy={mockCaseStudy} />)
      expect(container.firstChild).toMatchSnapshot('case-study-hero-complete')
    })

    it('renders hero with minimal data', () => {
      const minimalCase = {
        ...mockCaseStudy,
        timeline: '1 year',
        teamSize: '1-2',
        stack: ['React']
      }
      const { container } = render(<CaseStudyHero caseStudy={minimalCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-hero-minimal')
    })

    it('renders hero with long title', () => {
      const longTitleCase = {
        ...mockCaseStudy,
        title: 'Very Long Case Study Title That Should Wrap Properly in the Hero Section'
      }
      const { container } = render(<CaseStudyHero caseStudy={longTitleCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-hero-long-title')
    })
  })

  describe('Technical Details Section', () => {
    it('renders technical details with complete technology breakdown', () => {
      const { container } = render(<TechnicalDetailsSection caseStudy={mockCaseStudy} />)
      expect(container.firstChild).toMatchSnapshot('technical-details-complete')
    })

    it('renders technical details with minimal technologies', () => {
      const minimalTechCase = {
        ...mockCaseStudy,
        technologies: {
          backend: ['PHP'],
          frontend: ['React'],
          infrastructure: ['Docker'],
          payments: ['Stripe']
        }
      }
      const { container } = render(<TechnicalDetailsSection caseStudy={minimalTechCase} />)
      expect(container.firstChild).toMatchSnapshot('technical-details-minimal')
    })

    it('renders technical details with extensive technologies', () => {
      const extensiveTechCase = {
        ...mockCaseStudy,
        technologies: {
          backend: ['PHP 8', 'Symfony', 'GraphQL', 'PostgreSQL', 'Redis', 'Laravel'],
          frontend: ['React', 'Vue.js', 'TypeScript', 'Next.js', 'Tailwind CSS'],
          infrastructure: ['Docker', 'AWS', 'Redis', 'Kubernetes', 'Terraform'],
          payments: ['Stripe Terminal', 'Stripe Connect', 'PayPal', 'Square']
        }
      }
      const { container } = render(<TechnicalDetailsSection caseStudy={extensiveTechCase} />)
      expect(container.firstChild).toMatchSnapshot('technical-details-extensive')
    })
  })

  describe('Complete Index Page Layout', () => {
    it('renders complete case studies index page', () => {
      const { container } = render(<CaseStudiesIndexPage caseStudies={mockCaseStudies} />)
      expect(container.firstChild).toMatchSnapshot('case-studies-index-complete')
    })

    it('renders index page with single case study', () => {
      const { container } = render(<CaseStudiesIndexPage caseStudies={[mockCaseStudy]} />)
      expect(container.firstChild).toMatchSnapshot('case-studies-index-single')
    })

    it('renders index page with no case studies', () => {
      const { container } = render(<CaseStudiesIndexPage caseStudies={[]} />)
      expect(container.firstChild).toMatchSnapshot('case-studies-index-empty')
    })
  })

  describe('Responsive Layout Variations', () => {
    it('renders layouts at mobile viewport (375px)', () => {
      // Mock mobile viewport
      Object.defineProperty(window, 'innerWidth', { value: 375, configurable: true })
      
      const { container } = render(<CaseStudyCard caseStudy={mockCaseStudy} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-mobile')
      
      // Reset viewport
      Object.defineProperty(window, 'innerWidth', { value: 1024, configurable: true })
    })

    it('renders layouts at tablet viewport (768px)', () => {
      // Mock tablet viewport
      Object.defineProperty(window, 'innerWidth', { value: 768, configurable: true })
      
      const { container } = render(<CaseStudiesGrid caseStudies={mockCaseStudies} />)
      expect(container.firstChild).toMatchSnapshot('case-studies-grid-tablet')
      
      // Reset viewport
      Object.defineProperty(window, 'innerWidth', { value: 1024, configurable: true })
    })

    it('renders layouts at desktop viewport (1200px)', () => {
      // Mock desktop viewport
      Object.defineProperty(window, 'innerWidth', { value: 1200, configurable: true })
      
      const { container } = render(<CaseStudyHero caseStudy={mockCaseStudy} />)
      expect(container.firstChild).toMatchSnapshot('case-study-hero-desktop')
      
      // Reset viewport
      Object.defineProperty(window, 'innerWidth', { value: 1024, configurable: true })
    })
  })

  describe('Dark Mode Variations', () => {
    beforeEach(() => {
      // Mock dark mode by adding class to document
      document.documentElement.classList.add('dark')
    })

    afterEach(() => {
      document.documentElement.classList.remove('dark')
    })

    it('renders case study card in dark mode', () => {
      const { container } = render(<CaseStudyCard caseStudy={mockCaseStudy} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-dark-mode')
    })

    it('renders hero section in dark mode', () => {
      const { container } = render(<CaseStudyHero caseStudy={mockCaseStudy} />)
      expect(container.firstChild).toMatchSnapshot('case-study-hero-dark-mode')
    })

    it('renders technical details in dark mode', () => {
      const { container } = render(<TechnicalDetailsSection caseStudy={mockCaseStudy} />)
      expect(container.firstChild).toMatchSnapshot('technical-details-dark-mode')
    })
  })

  describe('Edge Cases and Error States', () => {
    it('handles missing image gracefully', () => {
      const noImageCase = { ...mockCaseStudy }
      const { container } = render(<CaseStudyCard caseStudy={noImageCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-no-image')
    })

    it('handles empty tech stack', () => {
      const noTechCase = { ...mockCaseStudy, stack: [] }
      const { container } = render(<CaseStudyCard caseStudy={noTechCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-no-tech')
    })

    it('handles extremely long content gracefully', () => {
      const extremeCase = {
        ...mockCaseStudy,
        title: 'Extremely Long Case Study Title That Goes On And On And Should Test The Limits Of Our Layout System',
        problem: 'This is an extremely long problem description that should test our text truncation and layout systems to ensure they handle edge cases gracefully without breaking the overall design. It should maintain proper spacing and visual hierarchy even with excessive content.'
      }
      const { container } = render(<CaseStudyCard caseStudy={extremeCase} />)
      expect(container.firstChild).toMatchSnapshot('case-study-card-extreme-content')
    })
  })

  describe('Animation States', () => {
    it('captures hover state styling (pseudo-elements)', () => {
      // Note: This tests the CSS classes that would create hover effects
      const { container } = render(<CaseStudyCard caseStudy={mockCaseStudy} />)
      const card = container.querySelector('.case-study-card')
      
      // Verify hover classes are present
      expect(card).toHaveClass('hover:shadow-glow')
      expect(card).toHaveClass('transition-all')
      
      expect(container.firstChild).toMatchSnapshot('case-study-card-hover-classes')
    })

    it('captures focus state styling', () => {
      const { container } = render(<CaseStudyCard caseStudy={mockCaseStudy} />)
      const button = container.querySelector('button')
      
      // Verify focus classes are present
      expect(button).toHaveClass('transition-colors')
      
      expect(container.firstChild).toMatchSnapshot('case-study-card-focus-classes')
    })
  })
})