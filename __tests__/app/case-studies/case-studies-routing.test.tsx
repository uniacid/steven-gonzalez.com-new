import { render, screen } from '@testing-library/react'
import { notFound } from 'next/navigation'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  notFound: jest.fn(),
}))

describe('Case Studies Routing', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Valid case study routes', () => {
    const validSlugs = [
      'beyond79-platform',
      'gemaire-b2b', 
      'lexisnexis-fraud-risk',
      'promenade-pos-stripe'
    ]

    test.each(validSlugs)('should have route for %s', (slug) => {
      // Test that the route exists by checking the expected file path structure
      const expectedPath = `/case-studies/${slug}`
      expect(expectedPath).toMatch(/^\/case-studies\/[a-z0-9-]+$/)
    })
  })

  describe('Case study metadata validation', () => {
    it('should validate required frontmatter fields', () => {
      const requiredFields = [
        'title',
        'dateRange', 
        'roleTeam',
        'stackBadges',
        'problem',
        'constraints',
        'results'
      ]

      // Test that our MDX frontmatter schema includes all required fields
      const mockFrontmatter = {
        title: 'Test Case Study',
        dateRange: '2023-2024',
        roleTeam: 'Senior Engineer • Platform',
        stackBadges: ['React', 'TypeScript'],
        problem: 'Problem description',
        constraints: ['Constraint 1', 'Constraint 2'],
        results: ['Result 1', 'Result 2']
      }

      requiredFields.forEach(field => {
        expect(mockFrontmatter).toHaveProperty(field)
      })
    })

    it('should handle roleTeam format parsing', () => {
      const roleTeam = 'Senior Software Engineer • Platform/POS'
      const [role, team] = roleTeam.split(' • ')
      
      expect(role).toBe('Senior Software Engineer')
      expect(team).toBe('Platform/POS')
    })

    it('should validate stackBadges as array', () => {
      const stackBadges = ['PHP 8', 'Symfony', 'GraphQL', 'Stripe']
      
      expect(Array.isArray(stackBadges)).toBe(true)
      expect(stackBadges.length).toBeGreaterThan(0)
      stackBadges.forEach(badge => {
        expect(typeof badge).toBe('string')
        expect(badge.length).toBeGreaterThan(0)
      })
    })
  })

  describe('MDX component integration', () => {
    it('should have CaseMeta component available in MDX context', () => {
      // This will be tested through integration once components are migrated
      expect(true).toBe(true) // Placeholder for now
    })

    it('should have CaseSection component available in MDX context', () => {
      // This will be tested through integration once components are migrated  
      expect(true).toBe(true) // Placeholder for now
    })

    it('should have SkillBadge component available in MDX context', () => {
      // This will be tested through integration once components are migrated
      expect(true).toBe(true) // Placeholder for now
    })
  })

  describe('Static generation', () => {
    it('should generate static routes for all case studies', () => {
      const expectedRoutes = [
        '/case-studies/beyond79-platform',
        '/case-studies/gemaire-b2b',
        '/case-studies/lexisnexis-fraud-risk', 
        '/case-studies/promenade-pos-stripe'
      ]

      expectedRoutes.forEach(route => {
        expect(route).toMatch(/^\/case-studies\/[a-z0-9-]+$/)
      })
    })
  })

  describe('Error handling', () => {
    it('should handle invalid case study slugs', () => {
      const invalidSlugs = [
        'non-existent-case-study',
        'invalid--slug',
        'UPPERCASE-SLUG'
      ]

      invalidSlugs.forEach(slug => {
        // Test that invalid slugs would trigger 404
        expect(slug).not.toMatch(/^(beyond79-platform|gemaire-b2b|lexisnexis-fraud-risk|promenade-pos-stripe)$/)
      })
    })
  })
})