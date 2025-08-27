export interface CaseStudy {
  slug: string
  title: string
  dateRange: string
  role: string
  team: string
  stack: string[]
  problem: string
  featured: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'dmbg-crm',
    title: 'Delta Medicare Benefits Group CRM',
    dateRange: '2023–2025',
    role: 'Lead Full Stack Developer',
    team: 'Full Stack Development',
    stack: ['Python', 'Flask', 'PostgreSQL', 'Redis', 'Socket.IO', 'Twilio', 'Docker', 'SQLAlchemy', 'Bootstrap 5', 'JavaScript'],
    problem: 'Medicare insurance sales required complex lead management, enrollment tracking, and commission calculations with strict regulatory compliance. Traditional CRM systems lacked specialized features for Medicare-specific workflows.',
    featured: true
  },
  {
    slug: 'promenade-pos-stripe',
    title: 'Promenade POS API + Stripe Reader Integration',
    dateRange: '2021–2025',
    role: 'Senior Software Engineer',
    team: 'Platform/POS',
    stack: ['PHP 8', 'Symfony (Magento wrapper)', 'GraphQL', 'Stripe', 'React', 'Docker', 'JMeter'],
    problem: "Promenade's in-store POS/checkout flow was fragmented across a legacy Magento 1 backend and new React/Vue POS frontend. Payments and hardware lacked reliable APIs.",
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
    problem: "Gemaire's B2B storefront needed scalable, reusable Magento modules to streamline complex account pricing, inventory visibility, and order workflows across multiple customer segments.",
    featured: false
  },
  {
    slug: 'beyond79-platform',
    title: 'Beyond79 — API Modernization & Delivery Pipeline',
    dateRange: '2016–2017',
    role: 'Senior Software Engineer',
    team: 'Platform',
    stack: ['PHP', 'Node.js', 'PostgreSQL', 'Docker', 'Nginx', 'Jest', 'PHPUnit', 'CI/CD'],
    problem: 'Multiple services lacked a consistent API contract and delivery pipeline, causing regressions and slow onboarding.',
    featured: false
  }
]

export function getCaseStudies(): CaseStudy[] {
  return caseStudies.sort((a, b) => {
    // Sort by end year (newest first), then by featured status
    const getEndYear = (dateRange: string) => parseInt(dateRange.split('–')[1] || dateRange)
    const aYear = getEndYear(a.dateRange)
    const bYear = getEndYear(b.dateRange)
    
    if (aYear !== bYear) {
      return bYear - aYear
    }
    
    // If same year, featured studies first
    if (a.featured && !b.featured) return -1
    if (!a.featured && b.featured) return 1
    
    return 0
  })
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter(cs => cs.featured).sort((a, b) => {
    const getEndYear = (dateRange: string) => parseInt(dateRange.split('–')[1] || dateRange)
    return getEndYear(b.dateRange) - getEndYear(a.dateRange)
  })
}

export function searchCaseStudies(query: string): CaseStudy[] {
  if (!query.trim()) return getCaseStudies()
  
  const searchTerm = query.toLowerCase()
  return caseStudies.filter(cs =>
    cs.title.toLowerCase().includes(searchTerm) ||
    cs.problem.toLowerCase().includes(searchTerm) ||
    cs.stack.some(tech => tech.toLowerCase().includes(searchTerm)) ||
    cs.team.toLowerCase().includes(searchTerm) ||
    cs.role.toLowerCase().includes(searchTerm)
  )
}

export function filterCaseStudiesByTech(technology: string): CaseStudy[] {
  if (!technology.trim()) return getCaseStudies()
  
  const techTerm = technology.toLowerCase()
  return caseStudies.filter(cs =>
    cs.stack.some(tech => tech.toLowerCase().includes(techTerm))
  )
}