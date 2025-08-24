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
    slug: 'nbkc-digital-banking',
    title: 'NBKC Bank Digital Banking Platform',
    dateRange: '2022–Present',
    role: 'Senior Full-Stack Engineer',
    team: 'Digital Banking',
    stack: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Express.js', 'AWS', 'Docker', 'Jest'],
    problem: "NBKC Bank needed to modernize their digital banking platform to provide customers with seamless online banking experiences while maintaining security and compliance standards.",
    featured: true
  },
  {
    slug: 'namepros-marketplace',
    title: 'NamePros Domain Marketplace Platform',
    dateRange: '2020–2022',
    role: 'Full-Stack Engineer',
    team: 'Platform Development',
    stack: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Express.js', 'JavaScript', 'HTML5', 'CSS3'],
    problem: 'NamePros needed to enhance their domain marketplace platform with modern features while maintaining performance for thousands of daily users.',
    featured: true
  },
  {
    slug: 'gemaire-ecommerce',
    title: 'Gemaire E-commerce Platform Enhancement',
    dateRange: '2018–2020',
    role: 'Software Developer',
    team: 'E-commerce Development',
    stack: ['JavaScript', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'jQuery', 'Bootstrap', 'Linux'],
    problem: "Gemaire Distributors needed to enhance their B2B e-commerce platform with modern features and improved user experience for their HVAC contractor customers.",
    featured: false
  },
  {
    slug: 'freelance-projects',
    title: 'Freelance Web Development Projects',
    dateRange: '2016–2017',
    role: 'Web Developer',
    team: 'Independent',
    stack: ['JavaScript', 'PHP', 'HTML5', 'CSS3', 'WordPress', 'MySQL', 'jQuery', 'Bootstrap'],
    problem: 'Various clients across maritime, precious metals, and technology industries needed modern, responsive websites and custom web applications.',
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