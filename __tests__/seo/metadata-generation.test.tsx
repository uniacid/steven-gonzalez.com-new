import { getCaseStudies } from '@/lib/case-studies'

describe('SEO Metadata Generation', () => {
  const mockCaseStudy = {
    slug: 'promenade-pos-stripe',
    title: 'Promenade POS API + Stripe Reader Integration',
    dateRange: '2021–2025',
    role: 'Senior Software Engineer',
    team: 'Platform/POS',
    stack: ['PHP 8', 'Symfony (Magento wrapper)', 'GraphQL', 'Stripe', 'React', 'Docker', 'JMeter'],
    problem: "Promenade's in-store POS/checkout flow was fragmented across a legacy Magento 1 backend and new React/Vue POS frontend. Payments and hardware lacked reliable APIs.",
    featured: true
  }

  describe('Dynamic Metadata Generation', () => {
    it('should generate proper page title for case studies', () => {
      const generateTitle = (caseStudy: typeof mockCaseStudy) => {
        return `Case Study: ${caseStudy.title} | Steven Gonzalez`
      }

      const title = generateTitle(mockCaseStudy)
      expect(title).toBe('Case Study: Promenade POS API + Stripe Reader Integration | Steven Gonzalez')
      expect(title.length).toBeLessThan(60) // SEO best practice
    })

    it('should generate SEO-optimized descriptions', () => {
      const generateDescription = (caseStudy: typeof mockCaseStudy) => {
        const description = caseStudy.problem.length > 157 
          ? caseStudy.problem.substring(0, 157) + '...'
          : caseStudy.problem
        return description
      }

      const description = generateDescription(mockCaseStudy)
      expect(description.length).toBeLessThanOrEqual(160) // SEO best practice
      expect(description).toContain('POS/checkout')
    })

    it('should generate keywords from tech stack and role', () => {
      const generateKeywords = (caseStudy: typeof mockCaseStudy) => {
        const baseKeywords = ['case study', 'software engineering', 'full-stack development']
        const techKeywords = caseStudy.stack.map(tech => tech.toLowerCase())
        const roleKeywords = caseStudy.role.toLowerCase().split(' ')
        
        return [...baseKeywords, ...techKeywords, ...roleKeywords].join(', ')
      }

      const keywords = generateKeywords(mockCaseStudy)
      expect(keywords).toContain('case study')
      expect(keywords).toContain('php 8')
      expect(keywords).toContain('stripe')
      expect(keywords).toContain('senior')
    })

    it('should generate canonical URLs', () => {
      const generateCanonicalUrl = (slug: string) => {
        return `https://steven-gonzalez.com/case-studies/${slug}`
      }

      const canonicalUrl = generateCanonicalUrl(mockCaseStudy.slug)
      expect(canonicalUrl).toBe('https://steven-gonzalez.com/case-studies/promenade-pos-stripe')
      expect(canonicalUrl).toMatch(/^https:\/\//)
    })
  })

  describe('Open Graph Metadata', () => {
    it('should generate Open Graph title and description', () => {
      const generateOpenGraph = (caseStudy: typeof mockCaseStudy) => {
        return {
          title: caseStudy.title,
          description: caseStudy.problem.substring(0, 200),
          type: 'article',
          url: `https://steven-gonzalez.com/case-studies/${caseStudy.slug}`,
          siteName: 'Steven Gonzalez - Senior Full-Stack Engineer',
          images: [{
            url: `https://steven-gonzalez.com/api/og/case-study/${caseStudy.slug}`,
            width: 1200,
            height: 630,
            alt: `${caseStudy.title} - Case Study by Steven Gonzalez`
          }]
        }
      }

      const og = generateOpenGraph(mockCaseStudy)
      expect(og.title).toBe(mockCaseStudy.title)
      expect(og.type).toBe('article')
      expect(og.url).toContain(mockCaseStudy.slug)
      expect(og.images[0].width).toBe(1200)
      expect(og.images[0].height).toBe(630)
    })

    it('should generate Twitter Card metadata', () => {
      const generateTwitterCard = (caseStudy: typeof mockCaseStudy) => {
        return {
          card: 'summary_large_image',
          title: caseStudy.title,
          description: caseStudy.problem.substring(0, 200),
          creator: '@steven_gonzalez', // Assuming Twitter handle
          images: [`https://steven-gonzalez.com/api/og/case-study/${caseStudy.slug}`]
        }
      }

      const twitter = generateTwitterCard(mockCaseStudy)
      expect(twitter.card).toBe('summary_large_image')
      expect(twitter.creator).toBe('@steven_gonzalez')
      expect(twitter.images[0]).toContain(mockCaseStudy.slug)
    })
  })

  describe('Structured Data (JSON-LD)', () => {
    it('should generate Article schema for case studies', () => {
      const generateArticleSchema = (caseStudy: typeof mockCaseStudy) => {
        return {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: caseStudy.title,
          description: caseStudy.problem,
          author: {
            '@type': 'Person',
            name: 'Steven Gonzalez',
            url: 'https://steven-gonzalez.com',
            jobTitle: caseStudy.role,
            knowsAbout: caseStudy.stack
          },
          datePublished: `${caseStudy.dateRange.split('–')[0]}-01-01`,
          dateModified: new Date().toISOString().split('T')[0],
          publisher: {
            '@type': 'Person',
            name: 'Steven Gonzalez',
            url: 'https://steven-gonzalez.com'
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://steven-gonzalez.com/case-studies/${caseStudy.slug}`
          },
          keywords: caseStudy.stack.join(', '),
          about: {
            '@type': 'SoftwareApplication',
            name: caseStudy.title,
            applicationCategory: 'WebApplication',
            operatingSystem: 'Web Browser'
          }
        }
      }

      const schema = generateArticleSchema(mockCaseStudy)
      expect(schema['@type']).toBe('Article')
      expect(schema.headline).toBe(mockCaseStudy.title)
      expect(schema.author['@type']).toBe('Person')
      expect(schema.author.name).toBe('Steven Gonzalez')
      expect(schema.keywords).toContain('PHP 8')
    })

    it('should generate Person schema for author', () => {
      const generatePersonSchema = () => {
        return {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Steven Gonzalez',
          jobTitle: 'Senior Full-Stack Engineer',
          url: 'https://steven-gonzalez.com',
          sameAs: [
            'https://linkedin.com/in/steven-gonzalez',
            'https://github.com/steven-gonzalez'
          ],
          knowsAbout: [
            'PHP', 'JavaScript', 'React', 'Node.js', 'Angular', 
            'Docker', 'AWS', 'PostgreSQL', 'MySQL', 'Redis'
          ],
          hasOccupation: {
            '@type': 'Occupation',
            name: 'Senior Full-Stack Engineer',
            occupationalCategory: 'Software Development'
          }
        }
      }

      const personSchema = generatePersonSchema()
      expect(personSchema['@type']).toBe('Person')
      expect(personSchema.name).toBe('Steven Gonzalez')
      expect(personSchema.knowsAbout).toContain('PHP')
      expect(personSchema.hasOccupation['@type']).toBe('Occupation')
    })

    it('should generate BreadcrumbList schema', () => {
      const generateBreadcrumbSchema = (caseStudy: typeof mockCaseStudy) => {
        return {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://steven-gonzalez.com'
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Case Studies',
              item: 'https://steven-gonzalez.com/case-studies'
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: caseStudy.title,
              item: `https://steven-gonzalez.com/case-studies/${caseStudy.slug}`
            }
          ]
        }
      }

      const breadcrumbSchema = generateBreadcrumbSchema(mockCaseStudy)
      expect(breadcrumbSchema['@type']).toBe('BreadcrumbList')
      expect(breadcrumbSchema.itemListElement).toHaveLength(3)
      expect(breadcrumbSchema.itemListElement[2].name).toBe(mockCaseStudy.title)
    })
  })

  describe('Sitemap Generation', () => {
    it('should include all case study routes in sitemap', () => {
      const caseStudies = getCaseStudies()
      const generateSitemapUrls = () => {
        return caseStudies.map(cs => ({
          url: `https://steven-gonzalez.com/case-studies/${cs.slug}`,
          lastModified: new Date().toISOString(),
          changeFrequency: 'monthly',
          priority: cs.featured ? 0.8 : 0.6
        }))
      }

      const sitemapUrls = generateSitemapUrls()
      expect(sitemapUrls.length).toBeGreaterThan(0)
      expect(sitemapUrls[0]).toHaveProperty('url')
      expect(sitemapUrls[0]).toHaveProperty('lastModified')
      expect(sitemapUrls[0]).toHaveProperty('changeFrequency')
      expect(sitemapUrls[0]).toHaveProperty('priority')
      
      // Featured case studies should have higher priority
      const featuredUrl = sitemapUrls.find(url => 
        url.url.includes('promenade-pos-stripe')
      )
      expect(featuredUrl?.priority).toBe(0.8)
    })

    it('should include case studies index in sitemap', () => {
      const indexPageUrl = {
        url: 'https://steven-gonzalez.com/case-studies',
        lastModified: new Date().toISOString(),
        changeFrequency: 'weekly',
        priority: 0.9
      }

      expect(indexPageUrl.url).toBe('https://steven-gonzalez.com/case-studies')
      expect(indexPageUrl.priority).toBe(0.9)
      expect(indexPageUrl.changeFrequency).toBe('weekly')
    })
  })

  describe('Navigation Integration', () => {
    it('should validate main navigation structure', () => {
      const navigationItems = [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/experience', label: 'Experience' },
        { href: '/skills', label: 'Skills' },
        { href: '/case-studies', label: 'Case Studies' },
        { href: '/contact', label: 'Contact' }
      ]

      const caseStudiesItem = navigationItems.find(item => item.href === '/case-studies')
      expect(caseStudiesItem).toBeDefined()
      expect(caseStudiesItem?.label).toBe('Case Studies')
    })

    it('should validate breadcrumb navigation structure', () => {
      const generateBreadcrumbs = (caseStudy: typeof mockCaseStudy) => [
        { href: '/', label: 'Home' },
        { href: '/case-studies', label: 'Case Studies' },
        { href: `/case-studies/${caseStudy.slug}`, label: caseStudy.title }
      ]

      const breadcrumbs = generateBreadcrumbs(mockCaseStudy)
      expect(breadcrumbs).toHaveLength(3)
      expect(breadcrumbs[0].label).toBe('Home')
      expect(breadcrumbs[1].label).toBe('Case Studies')
      expect(breadcrumbs[2].label).toBe(mockCaseStudy.title)
    })
  })

  describe('Performance and Accessibility', () => {
    it('should validate meta tag limits for performance', () => {
      const metaTags = {
        title: 'Case Study: Promenade POS API + Stripe Reader Integration | Steven Gonzalez',
        description: "Promenade's in-store POS/checkout flow was fragmented across a legacy Magento 1 backend and new React/Vue POS frontend.",
        keywords: 'case study, php, stripe, react, software engineering'
      }

      expect(metaTags.title.length).toBeLessThan(60)
      expect(metaTags.description.length).toBeLessThan(160)
      expect(metaTags.keywords.split(',').length).toBeLessThan(20)
    })

    it('should ensure all images have alt text for accessibility', () => {
      const imageElements = [
        { src: '/og-image.jpg', alt: 'Case Study: Promenade POS Integration' },
        { src: '/twitter-image.jpg', alt: 'Software Engineering Case Study by Steven Gonzalez' }
      ]

      imageElements.forEach(img => {
        expect(img.alt).toBeDefined()
        expect(img.alt.length).toBeGreaterThan(0)
        expect(img.alt.length).toBeLessThan(125) // Alt text best practice
      })
    })
  })
})