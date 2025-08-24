/**
 * Experience Data Management
 * Centralized data structure and utilities for professional experience
 */

export interface Experience {
  id: string
  role: string
  company: string
  dateRange: string
  location: string
  description: string[]
  technologies: string[]
  achievements?: string[]
  summary: string
  startDate: string // YYYY-MM format for sorting
  endDate: string | 'Present' // YYYY-MM format or 'Present'
  featured: boolean
}

// All professional experience from resume (2007-2025)
const experiences: Experience[] = [
  {
    id: 'promenade-group',
    role: 'Senior Software Engineer',
    company: 'Promenade Group',
    dateRange: 'June 2021 – Aug 2025',
    location: 'Remote - Boca Raton, FL',
    summary: 'Senior Full Stack Engineer driving innovative solutions across teams to elevate small business e-commerce experiences.',
    description: [
      'Collaborated closely with product and design teams to ideate and prioritize features, optimizing value delivery to ecommerce customers.',
      'Played an integral role in team projects, providing both technical expertise and leadership in API and frontend development, particularly around the POS/Checkout functionalities.',
      'Actively involved in streamlining Promenade Group\'s codebases (Alameda, Bloomnation), by optimizing backend services and frontend UI components.',
      'Championed the integration of Docker ecosystem into the team\'s workflow, conducting educational sessions for team members on best practices.'
    ],
    technologies: ['Magento 1.x', 'Symfony', 'React', 'Vue.js', 'GraphQL', 'Tailwind CSS', 'Stripe SDK', 'Foundation for Emails', 'Docker', 'JMeter'],
    achievements: [
      'POS Testing Design: Helped architect a comprehensive testing blueprint, enhancing the POS API system\'s reliability.',
      'POS API Design: Spearheaded the design and rollout of the backend API, ensuring seamless integration with the POS Frontend Cart.',
      'Stripe Card Reader Integration: Architected and executed the integration of Stripe Card Reader with the POS front end.',
      'Receipt Printer/Cash Register & Barcode Scanner Implementation: Pioneered the hardware epic\'s inaugural project.',
      'Team Collaboration & Onboarding: Acted as a pillar of support during team transitions, mentoring new members from the Restaurants and Ukraine teams.'
    ],
    startDate: '2021-06',
    endDate: '2025-08',
    featured: true
  },
  {
    id: 'lexisnexis-risk',
    role: 'Senior Software Engineer',
    company: 'LexisNexis Risk',
    dateRange: 'Nov 2018 – Mar 2021',
    location: 'Boca Raton, FL',
    summary: 'Full stack Senior software engineer worked on multiple high-priority fraud and risk platforms for state and government agencies.',
    description: [
      'Built new features to help extend fraud and risk applications for state and government agencies.',
      'Developing primarily in Angular 9/10 for frontend applications and either Laravel/Lumen (8.x) (PHP) or NodeJS for RESTful backend APIs.',
      'Helped support older web applications based in AngularJS 1.x and Zend Framework (PHP).',
      'Supported applications with automated testing either through PHPUnit or their respective language unit testing framework.',
      'Helped Support DevOps functions by working on Docker configuration of applications and creating new configurations.'
    ],
    technologies: ['Angular 9/10', 'Laravel', 'Lumen', 'NodeJS', 'AngularJS 1.x', 'Zend Framework', 'PHPUnit', 'Docker', 'Kubernetes', 'Python', 'Ansible', 'AWS GovCloud'],
    achievements: [
      'Led a 3-person team to rewrite Zend PHP based application (NAC) to Laravel 8.',
      'Worked with AVCC team to rewrite existing application from scratch utilizing latest generation frameworks.',
      'Built setup scripts for Kubernetes and worked on configuration where needed.',
      'Helped maintain Python scripts for backend office management and Ansible scripts for server management.'
    ],
    startDate: '2018-11',
    endDate: '2021-03',
    featured: true
  },
  {
    id: 'gemaire-watsco',
    role: 'Senior PHP Developer',
    company: 'Gemaire (Watsco – NYSE: WSO)',
    dateRange: 'Dec 2017 – Oct 2018',
    location: 'Deerfield, FL',
    summary: 'Senior PHP Developer for Gemaire, an HVAC distributor company managing Magento-based B2B customer features.',
    description: [
      'Helped manage, extend and oversee Gemaire\'s Magento based website and coordinate with parent and sister company team members.',
      'Built stable and reusable Magento extensions to help handle daily business operations and specific B2B customer facing features.',
      'Enhanced existing website Customer features and created new features to help customers better operate and maintain their own businesses.',
      'Working on a companywide (Watsco) project to help enable Customers to maintain their internal supply inventory of products and parts.'
    ],
    technologies: ['Magento EE 1.x', 'MySQL', 'Redis', 'jQuery', 'Docker', 'Git', 'Jenkins'],
    achievements: [
      'Built inventory management system for B2B customers to manage their internal supply inventory.',
      'Created reusable Magento extensions used across the Watsco company network.',
      'Enhanced customer experience by allowing better business operations management through website features.'
    ],
    startDate: '2017-12',
    endDate: '2018-10',
    featured: true
  },
  {
    id: 'sync-development',
    role: 'Consultant Developer',
    company: 'Sync Development, Inc.',
    dateRange: 'July 2016 – Present',
    location: 'Boca Raton, FL',
    summary: 'Client projects working on domain marketplace platforms and banking applications under my own company.',
    description: [
      'NamePros.com - Domain name buy & trade community: Implemented and enhanced new website features, working on both Frontend and Backend.',
      'Created Node.js/WebSocket\'s web chat application integrated into the newly designed website for real-time user interaction.',
      'NBKC.com - Kansas based bank: Managed transition from .NET based CMS to newly designed site based on OctoberCMS.',
      'Created various plugins including Form plugins, Mortgage Rates Plugin, Team Profile Plugin, and Visitor Tracking plugin.',
      'Server Administrator: Setup and managed multiple AWS servers for Production, Staging and Development environments.'
    ],
    technologies: ['Yii2', 'MongoDB', 'ElasticSearch', 'Backbone.js', 'jQuery', 'Node.js', 'Express', 'OctoberCMS', 'Laravel', 'MySQL', 'AWS', 'Vagrant'],
    achievements: [
      'Built real-time web chat application using Node.js and WebSockets for enhanced user interaction.',
      'Successfully migrated bank website from .NET to Laravel-based CMS.',
      'Created comprehensive mortgage rates integration using Mortech API.',
      'Implemented visitor tracking system with custom JavaScript event firing capabilities.'
    ],
    startDate: '2016-07',
    endDate: 'Present',
    featured: false
  },
  {
    id: 'beyond79',
    role: 'Web Developer',
    company: 'Beyond79/John Galt Refining',
    dateRange: 'Feb 2011 – July 2016',
    location: 'Delray Beach, FL',
    summary: 'Lead Senior Web Developer for Beyond79, managing multiple API-based websites and backend administration systems.',
    description: [
      'Helped manage, extend and oversee multiple API based websites and a Backend Administration/CRM/Reporting system.',
      'Managed and enhanced all web properties including SellYourGold.com, GoldKit.com, ThingsWeBuy.com, and others.',
      'Implemented and enhanced Customer Payments system to enable payments via Check, PayPal or ACH with fraud detection.',
      'Provided desktop/application support for all company departments (Customer Support, Processing, Payments, Management).',
      'Server Administrator: Managed hosting transition from Softlayer to AWS and coordinated deployment procedures.'
    ],
    technologies: ['Custom PHP5 MVC Framework', 'Laravel', 'AngularJS', 'jQuery', 'MySQL', 'Git', 'HAproxy', 'Postfix'],
    achievements: [
      'Built comprehensive customer payments system with fraud detection and multiple payment methods.',
      'Successfully managed hosting transition from Softlayer to AWS.',
      'Implemented automated mail fulfillment printing system.',
      'Managed multiple high-availability servers with HAproxy Load Balancers and Master/Slave MySQL setup.'
    ],
    startDate: '2011-02',
    endDate: '2016-07',
    featured: false
  },
  {
    id: 'maritime-executive',
    role: 'Director of Technical Services',
    company: 'Maritime Executive/TM Marketing',
    dateRange: 'May 2008 – Feb 2011',
    location: 'Ft Lauderdale, FL',
    summary: 'Web Developer/Sys Admin/IT Director handling IT administration and web development for maritime industry clients.',
    description: [
      'Handled IT and Server Administration as well as all Web & Programming related tasks for in-house projects and clients.',
      'Maintained and extended MarEx website built on Django (python) and PostgreSQL, ported to CakePHP and MySQL.',
      'Maintained, updated and extended many sites for SEACOR (Large Corporation with many websites).',
      'Built dynamic maritime school website (MITAGS/PMI) with Student Registration and Payment capabilities.',
      'Created fully dynamic sites with CMS for various clients including custom bicycle shop (Alchemy Bicycles).'
    ],
    technologies: ['PHP4/5', 'CakePHP', 'CodeIgniter', 'MVC', 'Joomla', 'jQuery', 'Scriptaculous', 'MySQL', 'JavaScript', 'XHTML', 'CSS', 'SVN', 'LAMP', 'Adobe CS5'],
    achievements: [
      'Successfully ported Django/PostgreSQL application to CakePHP/MySQL for better flexibility.',
      'Built comprehensive CMS systems with Page Module, Photo Module, Gallery Module, Events Calendar.',
      'Created student registration and payment system for maritime school.',
      'Managed multiple high-profile corporate websites for SEACOR holdings.'
    ],
    startDate: '2008-05',
    endDate: '2011-02',
    featured: false
  },
  {
    id: 'early-career',
    role: 'Web Developer',
    company: 'Various Companies',
    dateRange: 'July 2007 – May 2008',
    location: 'South Florida',
    summary: 'Early career web development roles building foundational skills across multiple companies and projects.',
    description: [
      'Pound Interactive: Worked on Gadzeus (social platform for College Sororities and Fraternities) using Custom PHP MVC Framework.',
      'Enocs, LLC: Extended and maintained promotemysong.com using CakePHP, helped with various client HTML sites.',
      'Adultchamber/LifeStyles BBS: Designed Adultchamber v3.0+ Core System, converted static HTML site to fully dynamic website with CodeIgniter.',
      'Built comprehensive CMS Backend for site control including WYSIWYG component, Directory Listings, Newsletter Module, User/Membership Module.'
    ],
    technologies: ['PHP5', 'CakePHP', 'CodeIgniter', 'MVC', 'Joomla', 'MySQL', 'XHTML', 'CSS', 'SVN', 'LAMP'],
    achievements: [
      'Successfully converted static HTML site to fully dynamic website with comprehensive CMS.',
      'Built user membership system with newsletter and directory functionality.',
      'Setup and administered LAMP servers for hosting and clientele.',
      'Gained experience with multiple PHP frameworks and content management systems.'
    ],
    startDate: '2007-07',
    endDate: '2008-05',
    featured: false
  }
]

/**
 * Get all experience entries sorted by start date (most recent first)
 */
export function getExperiences(): Experience[] {
  return [...experiences].sort((a, b) => {
    // Handle 'Present' as current date for sorting
    const endA = a.endDate === 'Present' ? '2030-12' : a.endDate
    const endB = b.endDate === 'Present' ? '2030-12' : b.endDate
    
    // Sort by end date descending (most recent first), then by start date
    const endComparison = endB.localeCompare(endA)
    if (endComparison !== 0) {
      return endComparison
    }
    
    // If end dates are the same, sort by start date descending
    return b.startDate.localeCompare(a.startDate)
  })
}

/**
 * Get featured experience entries only
 */
export function getFeaturedExperiences(): Experience[] {
  return getExperiences().filter(exp => exp.featured)
}

/**
 * Get experience by ID
 */
export function getExperienceById(id: string): Experience | undefined {
  return experiences.find(exp => exp.id === id)
}

/**
 * Get experiences by company
 */
export function getExperiencesByCompany(company: string): Experience[] {
  return experiences.filter(exp => 
    exp.company.toLowerCase().includes(company.toLowerCase())
  )
}

/**
 * Get all unique technologies across all experiences
 */
export function getAllTechnologies(): string[] {
  const techs = new Set<string>()
  experiences.forEach(exp => {
    exp.technologies.forEach(tech => techs.add(tech))
  })
  return Array.from(techs).sort()
}

/**
 * Get experiences by technology
 */
export function getExperiencesByTechnology(technology: string): Experience[] {
  return experiences.filter(exp =>
    exp.technologies.some(tech =>
      tech.toLowerCase().includes(technology.toLowerCase())
    )
  )
}

/**
 * Get career duration in years
 */
export function getCareerDuration(): number {
  const startYear = 2007
  const currentYear = new Date().getFullYear()
  return currentYear - startYear
}

/**
 * Get total years of experience with a specific technology
 */
export function getTechnologyExperience(technology: string): number {
  let totalYears = 0
  const techExperiences = getExperiencesByTechnology(technology)
  
  techExperiences.forEach(exp => {
    const startYear = parseInt(exp.startDate.split('-')[0])
    const endYear = exp.endDate === 'Present' 
      ? new Date().getFullYear()
      : parseInt(exp.endDate.split('-')[0])
    
    totalYears += (endYear - startYear + 1)
  })
  
  return totalYears
}

/**
 * Get experiences within a date range
 */
export function getExperiencesByDateRange(startYear: number, endYear?: number): Experience[] {
  const end = endYear || startYear // Default to single year if endYear not provided
  
  return experiences.filter(exp => {
    const expStartYear = parseInt(exp.startDate.split('-')[0])
    const expEndYear = exp.endDate === 'Present' 
      ? new Date().getFullYear()
      : parseInt(exp.endDate.split('-')[0])
    
    // Check if experience overlaps with the specified range
    return expStartYear <= end && expEndYear >= startYear
  })
}

/**
 * Get most recent N experiences
 */
export function getRecentExperiences(count: number = 3): Experience[] {
  return getExperiences().slice(0, count)
}

/**
 * Convert Experience to TimelineItemProps format for backward compatibility
 */
export interface TimelineItemProps {
  role: string
  company: string
  dateRange: string
  location: string
  description: string[]
  technologies: string[]
  achievements?: string[]
}

export function experienceToTimelineItem(experience: Experience): TimelineItemProps {
  return {
    role: experience.role,
    company: experience.company,
    dateRange: experience.dateRange,
    location: experience.location,
    description: experience.description,
    technologies: experience.technologies,
    achievements: experience.achievements
  }
}

/**
 * Convert all experiences to TimelineItemProps format
 */
export function getExperiencesAsTimelineItems(): TimelineItemProps[] {
  return getExperiences().map(experienceToTimelineItem)
}

/**
 * Get experience statistics
 */
export interface ExperienceStats {
  totalExperiences: number
  totalYears: number
  featuredCount: number
  topTechnologies: string[]
  companiesWorkedFor: string[]
  currentRole: Experience | null
}

export function getExperienceStats(): ExperienceStats {
  const allExperiences = getExperiences()
  const featuredExperiences = getFeaturedExperiences()
  const technologies = getAllTechnologies()
  
  // Count technology usage to find top technologies
  const techCount = new Map<string, number>()
  allExperiences.forEach(exp => {
    exp.technologies.forEach(tech => {
      techCount.set(tech, (techCount.get(tech) || 0) + 1)
    })
  })
  
  const topTechnologies = Array.from(techCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(entry => entry[0])
  
  const currentRole = allExperiences.find(exp => exp.endDate === 'Present') || null
  
  return {
    totalExperiences: allExperiences.length,
    totalYears: getCareerDuration(),
    featuredCount: featuredExperiences.length,
    topTechnologies,
    companiesWorkedFor: allExperiences.map(exp => exp.company),
    currentRole
  }
}

export type { Experience, TimelineItemProps, ExperienceStats }