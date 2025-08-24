import { Metadata } from 'next'
import { getCaseStudies, type CaseStudy } from './case-studies'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://steven-gonzalez.com'
const SITE_NAME = 'Steven Gonzalez - Senior Full-Stack Engineer'
const AUTHOR_NAME = 'Steven Gonzalez'
const TWITTER_HANDLE = '@steven_gonzalez'

export function generateCaseStudyMetadata(caseStudy: CaseStudy): Metadata {
  // Optimize title for SEO - keep under 60 characters
  const maxTitleLength = 35 // Leave room for " | Steven Gonzalez" (20 chars)
  const shortTitle = caseStudy.title.length > maxTitleLength 
    ? caseStudy.title.substring(0, maxTitleLength).trim() + '...' 
    : caseStudy.title
  const title = `${shortTitle} | Steven Gonzalez`
  const description = caseStudy.problem.length > 157 
    ? caseStudy.problem.substring(0, 156) + '...'
    : caseStudy.problem
  
  const url = `${SITE_URL}/case-studies/${caseStudy.slug}`
  const ogImageUrl = `${SITE_URL}/api/og/case-study/${caseStudy.slug}`
  
  // Generate keywords from tech stack, role, and industry terms
  const baseKeywords = ['case study', 'software engineering', 'full-stack development']
  const techKeywords = caseStudy.stack.map(tech => tech.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').trim())
  const roleKeywords = caseStudy.role.toLowerCase().split(' ')
  const teamKeywords = caseStudy.team ? caseStudy.team.toLowerCase().split(/[•\s]+/).filter(Boolean) : []
  
  const keywords = [...new Set([...baseKeywords, ...techKeywords, ...roleKeywords, ...teamKeywords])].join(', ')

  return {
    title,
    description,
    keywords,
    authors: [{ name: AUTHOR_NAME }],
    creator: AUTHOR_NAME,
    publisher: AUTHOR_NAME,
    
    // Canonical URL
    alternates: {
      canonical: url
    },

    // Open Graph
    openGraph: {
      title,
      description,
      type: 'article',
      url,
      siteName: SITE_NAME,
      images: [{
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: `${caseStudy.title} - Case Study by Steven Gonzalez`,
        type: 'image/png'
      }],
      locale: 'en_US',
      publishedTime: `${caseStudy.dateRange.split('–')[0]}-01-01T00:00:00.000Z`,
      modifiedTime: new Date().toISOString(),
      authors: [AUTHOR_NAME],
      tags: caseStudy.stack
    },

    // Twitter Card
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: TWITTER_HANDLE,
      images: [ogImageUrl]
    },

    // Additional metadata
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    // Verification and other meta
    other: {
      'article:author': AUTHOR_NAME,
      'article:published_time': `${caseStudy.dateRange.split('–')[0]}-01-01T00:00:00.000Z`,
      'article:modified_time': new Date().toISOString(),
      'article:tag': caseStudy.stack.join(','),
      'og:image:alt': `${caseStudy.title} - Case Study by Steven Gonzalez`
    }
  }
}

export function generateCaseStudiesIndexMetadata(): Metadata {
  const title = 'Case Studies | Steven Gonzalez - Senior Full-Stack Engineer'
  const description = 'Explore real-world engineering solutions spanning PHP, JavaScript, cloud platforms, and technical leadership across B2B, government, and enterprise applications.'
  const url = `${SITE_URL}/case-studies`
  const ogImageUrl = `${SITE_URL}/api/og/case-studies`

  const caseStudies = getCaseStudies()
  const allTechnologies = [...new Set(caseStudies.flatMap(cs => cs.stack))].slice(0, 15) // Limit for SEO
  const keywords = [
    'case studies', 'software engineering portfolio', 'full-stack development', 
    'technical leadership', 'enterprise applications', 'B2B solutions',
    ...allTechnologies.map(tech => tech.toLowerCase())
  ].join(', ')

  return {
    title,
    description,
    keywords,
    authors: [{ name: AUTHOR_NAME }],
    creator: AUTHOR_NAME,
    publisher: AUTHOR_NAME,

    // Canonical URL
    alternates: {
      canonical: url
    },

    // Open Graph
    openGraph: {
      title,
      description,
      type: 'website',
      url,
      siteName: SITE_NAME,
      images: [{
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Case Studies - Software Engineering Portfolio by Steven Gonzalez',
        type: 'image/png'
      }],
      locale: 'en_US'
    },

    // Twitter Card
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: TWITTER_HANDLE,
      images: [ogImageUrl]
    },

    // Robots and indexing
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    }
  }
}

export function generateArticleStructuredData(caseStudy: CaseStudy) {
  const url = `${SITE_URL}/case-studies/${caseStudy.slug}`
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: caseStudy.title,
    description: caseStudy.problem,
    author: {
      '@type': 'Person',
      name: AUTHOR_NAME,
      url: SITE_URL,
      jobTitle: caseStudy.role,
      knowsAbout: caseStudy.stack,
      sameAs: [
        'https://linkedin.com/in/steven-gonzalez',
        'https://github.com/steven-gonzalez'
      ]
    },
    datePublished: `${caseStudy.dateRange.split('–')[0]}-01-01T00:00:00.000Z`,
    dateModified: new Date().toISOString(),
    publisher: {
      '@type': 'Person',
      name: AUTHOR_NAME,
      url: SITE_URL
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    },
    url,
    keywords: caseStudy.stack.join(', '),
    about: {
      '@type': 'Thing',
      name: caseStudy.title,
      description: caseStudy.problem
    },
    mentions: caseStudy.stack.map(tech => ({
      '@type': 'SoftwareApplication',
      name: tech
    })),
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL
    }
  }
}

export function generateBreadcrumbStructuredData(caseStudy: CaseStudy) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Case Studies',
        item: `${SITE_URL}/case-studies`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: caseStudy.title,
        item: `${SITE_URL}/case-studies/${caseStudy.slug}`
      }
    ]
  }
}

export function generatePersonStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: AUTHOR_NAME,
    jobTitle: 'Senior Full-Stack Engineer',
    url: SITE_URL,
    sameAs: [
      'https://linkedin.com/in/steven-gonzalez',
      'https://github.com/steven-gonzalez'
    ],
    knowsAbout: [
      'PHP', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Node.js',
      'Docker', 'AWS', 'PostgreSQL', 'MySQL', 'Redis', 'GraphQL',
      'Software Architecture', 'Full-Stack Development', 'Technical Leadership'
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Senior Full-Stack Engineer',
      occupationalCategory: 'Software Development',
      skills: [
        'Full-Stack Development', 'Software Architecture', 'Technical Leadership',
        'Database Design', 'API Development', 'Cloud Infrastructure'
      ]
    },
    alumniOf: {
      '@type': 'Organization',
      name: 'Various Technology Companies'
    }
  }
}

export function generateWebsiteStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    description: 'Senior Full-Stack Engineer portfolio showcasing real-world software engineering solutions and technical leadership experience.',
    url: SITE_URL,
    author: {
      '@type': 'Person',
      name: AUTHOR_NAME
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/case-studies?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  }
}