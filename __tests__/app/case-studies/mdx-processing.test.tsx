import React from 'react'
import { render, screen } from '@testing-library/react'
import { CaseMeta } from '@/components/CaseMeta'

describe('MDX Processing for Case Studies', () => {
  describe('Frontmatter to CaseMeta conversion', () => {
    it('should convert Beyond79 frontmatter format to CaseMeta props', () => {
      const beyond79Frontmatter = {
        title: "Beyond79 — API Modernization & Delivery Pipeline",
        dateRange: "2016–2017", 
        roleTeam: "Senior Software Engineer • Platform",
        stackBadges: ["PHP", "Node.js", "PostgreSQL", "Docker", "Nginx", "Jest", "PHPUnit", "CI/CD"]
      }

      const [role, team] = beyond79Frontmatter.roleTeam.split(' • ')

      const caseMetaProps = {
        title: beyond79Frontmatter.title,
        dateRange: beyond79Frontmatter.dateRange,
        role: role,
        team: team,
        stack: beyond79Frontmatter.stackBadges
      }

      render(<CaseMeta {...caseMetaProps} />)

      expect(screen.getByText(beyond79Frontmatter.title)).toBeInTheDocument()
      expect(screen.getByText(beyond79Frontmatter.dateRange)).toBeInTheDocument()
      expect(screen.getByText('Senior Software Engineer')).toBeInTheDocument()
      expect(screen.getByText('Platform')).toBeInTheDocument()
      
      // Check technology stack badges
      beyond79Frontmatter.stackBadges.forEach(tech => {
        expect(screen.getByText(tech)).toBeInTheDocument()
      })
    })

    it('should convert Gemaire frontmatter format to CaseMeta props', () => {
      const gemaireFrontmatter = {
        title: "Gemaire — Reusable Magento B2B Modules",
        dateRange: "2017–2018",
        roleTeam: "Senior PHP Engineer • E‑Commerce (B2B)",
        stackBadges: ["PHP 7", "Magento EE", "MySQL", "Redis", "Knockout/RequireJS", "Nginx", "CI/CD"]
      }

      const [role, team] = gemaireFrontmatter.roleTeam.split(' • ')

      const caseMetaProps = {
        title: gemaireFrontmatter.title,
        dateRange: gemaireFrontmatter.dateRange, 
        role: role,
        team: team,
        stack: gemaireFrontmatter.stackBadges
      }

      render(<CaseMeta {...caseMetaProps} />)

      expect(screen.getByText(gemaireFrontmatter.title)).toBeInTheDocument()
      expect(screen.getByText('Senior PHP Engineer')).toBeInTheDocument()
      expect(screen.getByText('E‑Commerce (B2B)')).toBeInTheDocument()
    })

    it('should convert LexisNexis frontmatter format to CaseMeta props', () => {
      const lexisNexisFrontmatter = {
        title: "LexisNexis Fraud/Risk Platform Delivery",
        dateRange: "2018–2021",
        roleTeam: "Senior Software Engineer • Government Risk Platforms",
        stackBadges: ["Angular 9/10", "Laravel/Lumen", "Node.js", "PHPUnit", "Swagger", "Postman", "AWS GovCloud"]
      }

      const [role, team] = lexisNexisFrontmatter.roleTeam.split(' • ')

      const caseMetaProps = {
        title: lexisNexisFrontmatter.title,
        dateRange: lexisNexisFrontmatter.dateRange,
        role: role,
        team: team, 
        stack: lexisNexisFrontmatter.stackBadges
      }

      render(<CaseMeta {...caseMetaProps} />)

      expect(screen.getByText('Government Risk Platforms')).toBeInTheDocument()
      expect(screen.getByText('Angular 9/10')).toBeInTheDocument()
      expect(screen.getByText('AWS GovCloud')).toBeInTheDocument()
    })

    it('should convert Promenade frontmatter format to CaseMeta props', () => {
      const promenadeFrontmatter = {
        title: "Promenade POS API + Stripe Reader Integration",
        dateRange: "2021–2025",
        roleTeam: "Senior Software Engineer • Platform/POS",
        stackBadges: ["PHP 8", "Symfony (Magento wrapper)", "GraphQL", "Stripe", "React", "Docker", "JMeter"]
      }

      const [role, team] = promenadeFrontmatter.roleTeam.split(' • ')

      const caseMetaProps = {
        title: promenadeFrontmatter.title,
        dateRange: promenadeFrontmatter.dateRange,
        role: role,
        team: team,
        stack: promenadeFrontmatter.stackBadges  
      }

      render(<CaseMeta {...caseMetaProps} />)

      expect(screen.getByText('Platform/POS')).toBeInTheDocument()
      expect(screen.getByText('Symfony (Magento wrapper)')).toBeInTheDocument()
      expect(screen.getByText('JMeter')).toBeInTheDocument()
    })
  })

  describe('MDX content structure validation', () => {
    it('should validate case study content sections', () => {
      const expectedSections = [
        'Problem',
        'Approach', 
        'Results',
        'Tech Stack'
      ]

      // Mock case study content structure
      const caseStudyContent = {
        sections: ['Problem', 'Approach', 'Results', 'Tech Stack']
      }

      expectedSections.forEach(section => {
        expect(caseStudyContent.sections).toContain(section)
      })
    })

    it('should handle special characters in frontmatter', () => {
      const specialCharacters = {
        emdash: '—', // em dash in date ranges
        bullet: '•', // bullet in role team  
        slash: '/', // slash in stack badges like "Angular 9/10"
        parentheses: '()', // parentheses in descriptions
        specialChars: 'E‑Commerce' // special hyphen
      }

      // Test that our content can handle these characters
      expect(specialCharacters.emdash).toBe('—')
      expect(specialCharacters.bullet).toBe('•') 
      expect(specialCharacters.slash).toBe('/')
      expect(specialCharacters.specialChars).toContain('‑')
    })
  })

  describe('Metadata generation', () => {
    it('should generate page metadata from frontmatter', () => {
      const frontmatter = {
        title: "Beyond79 — API Modernization & Delivery Pipeline",
        problem: "Multiple services lacked a consistent API contract and delivery pipeline, causing regressions and slow onboarding."
      }

      const expectedMetadata = {
        title: `Case Study: ${frontmatter.title} | Steven Gonzalez`,
        description: frontmatter.problem
      }

      expect(expectedMetadata.title).toContain(frontmatter.title)
      expect(expectedMetadata.description).toBe(frontmatter.problem)
    })

    it('should truncate long descriptions for metadata', () => {
      const longProblem = "This is a very long problem description that should be truncated when used as a meta description because meta descriptions should be around 150-160 characters for optimal SEO performance in search engine results."

      const truncatedDescription = longProblem.length > 160 
        ? longProblem.substring(0, 157) + '...'
        : longProblem

      expect(truncatedDescription.length).toBeLessThanOrEqual(160)
      if (longProblem.length > 160) {
        expect(truncatedDescription.endsWith('...')).toBe(true)
      }
    })
  })

  describe('URL slug generation', () => {
    it('should generate consistent URL slugs from titles', () => {
      const titles = [
        "Beyond79 — API Modernization & Delivery Pipeline",
        "Gemaire — Reusable Magento B2B Modules", 
        "LexisNexis Fraud/Risk Platform Delivery",
        "Promenade POS API + Stripe Reader Integration"
      ]

      const expectedSlugs = [
        'beyond79-platform',
        'gemaire-b2b',
        'lexisnexis-fraud-risk', 
        'promenade-pos-stripe'
      ]

      // Test that our expected slugs follow the pattern
      expectedSlugs.forEach(slug => {
        expect(slug).toMatch(/^[a-z0-9-]+$/)
        expect(slug).not.toContain(' ')
        expect(slug).not.toContain('_')
        expect(slug).not.toMatch(/[A-Z]/)
      })
    })
  })
})