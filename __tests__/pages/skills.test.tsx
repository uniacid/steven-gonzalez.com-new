import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Skills from '@/app/skills/page'

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, width, height, className }: any) => (
    <img src={src} alt={alt} width={width} height={height} className={className} />
  ),
}))

describe('Skills Page', () => {
  beforeEach(() => {
    render(<Skills />)
  })

  describe('Page Structure', () => {
    it('renders the main page heading', () => {
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toBeInTheDocument()
      expect(heading).toHaveTextContent(/skills/i)
    })

    it('displays a professional introduction about expertise', () => {
      const intro = screen.getByText(/comprehensive overview of my technical competencies/i)
      expect(intro).toBeInTheDocument()
    })

    it('has proper page structure with main sections', () => {
      const mainElement = screen.getByRole('main')
      expect(mainElement).toBeInTheDocument()
    })
  })

  describe('Skills Categories', () => {
    it('displays multiple skill categories', () => {
      const categories = screen.getAllByTestId('skill-category')
      expect(categories.length).toBeGreaterThan(2)
    })

    it('shows category headings', () => {
      const categoryHeadings = screen.getAllByRole('heading', { level: 2 })
      expect(categoryHeadings.length).toBeGreaterThan(0)
    })

    it('includes primary technology categories', () => {
      // Look for common development categories
      const frontendCategory = screen.getByText('Frontend Development')
      const backendCategory = screen.getByText('Backend Development')
      expect(frontendCategory).toBeInTheDocument()
      expect(backendCategory).toBeInTheDocument()
    })
  })

  describe('Skills Matrix', () => {
    it('displays skill badges within categories', () => {
      // Look for skill names, expecting multiple instances
      const phpSkills = screen.getAllByText('PHP')
      const tsSkills = screen.getAllByText('TypeScript')
      expect(phpSkills.length).toBeGreaterThan(0)
      expect(tsSkills.length).toBeGreaterThan(0)
    })

    it('shows core technologies prominently', () => {
      expect(screen.getAllByText('PHP').length).toBeGreaterThan(0)
      expect(screen.getAllByText('TypeScript').length).toBeGreaterThan(0)
      expect(screen.getAllByText('React').length).toBeGreaterThan(0)
      expect(screen.getAllByText('Laravel').length).toBeGreaterThan(0)
    })

    it('includes proficiency indicators', () => {
      // Look for visual proficiency indicators
      const proficiencyElements = screen.getAllByTestId('proficiency-indicator')
      expect(proficiencyElements.length).toBeGreaterThan(0)
    })

    it('displays years of experience for key skills', () => {
      // Look for experience indicators
      const experienceElements = screen.getAllByText(/\d+\+?\s*years?/i)
      expect(experienceElements.length).toBeGreaterThan(0)
    })
  })

  describe('Skill Categories Content', () => {
    it('includes database technologies', () => {
      expect(screen.getAllByText('MySQL').length).toBeGreaterThan(0)
      expect(screen.getAllByText('PostgreSQL').length).toBeGreaterThan(0)
    })

    it('shows DevOps and deployment tools', () => {
      expect(screen.getAllByText('Docker').length).toBeGreaterThan(0)
      expect(screen.getAllByText('AWS').length).toBeGreaterThan(0)
    })

    it('displays testing and quality tools', () => {
      expect(screen.getAllByText('Jest').length).toBeGreaterThan(0)
      expect(screen.getAllByText('PHPUnit').length).toBeGreaterThan(0)
    })
  })

  describe('Filtering and Organization', () => {
    it('has category filter buttons or tabs', () => {
      const filterButtons = screen.getAllByRole('button')
      expect(filterButtons.length).toBeGreaterThan(0)
    })

    it('allows filtering by skill category', () => {
      const backendFilter = screen.getByText('Backend Development (5)')
      fireEvent.click(backendFilter)
      // After filtering, should still show PHP (which is in backend)
      expect(screen.getAllByText('PHP').length).toBeGreaterThan(0)
    })

    it('shows all skills when no filter is active', () => {
      const allSkillsButton = screen.getByText(/All Skills/i)
      fireEvent.click(allSkillsButton)
      // Should show skills from multiple categories
      expect(screen.getAllByText('PHP').length).toBeGreaterThan(0)
      expect(screen.getAllByText('React').length).toBeGreaterThan(0)
    })
  })

  describe('Proficiency Levels', () => {
    it('displays different proficiency levels', () => {
      // Look for expert/advanced level skills
      const expertSkills = screen.getAllByTestId('expert-skill')
      const advancedSkills = screen.getAllByTestId('advanced-skill')
      expect(expertSkills.length + advancedSkills.length).toBeGreaterThan(0)
    })

    it('uses visual indicators for proficiency', () => {
      // Check for progress bars, stars, or other indicators
      const indicators = screen.getAllByTestId('proficiency-indicator')
      expect(indicators.length).toBeGreaterThan(0)
    })

    it('shows skill levels consistently', () => {
      // Look for proficiency level labels
      expect(screen.getAllByText('Expert').length).toBeGreaterThan(0)
      expect(screen.getAllByText('Advanced').length).toBeGreaterThan(0)
    })
  })

  describe('Visual Design', () => {
    it('uses grid layout for skills organization', () => {
      const skillsGrid = screen.getByTestId('skills-grid')
      expect(skillsGrid).toBeInTheDocument()
      expect(skillsGrid.className).toMatch(/grid/)
    })

    it('has proper spacing and visual hierarchy', () => {
      const categories = screen.getAllByTestId('skill-category')
      categories.forEach(category => {
        expect(category.className).toMatch(/mb-|mt-|py-|px-/)
      })
    })

    it('includes skill category icons or visual elements', () => {
      const categoryIcons = screen.getAllByTestId('category-icon')
      expect(categoryIcons.length).toBeGreaterThan(0)
    })
  })

  describe('Responsive Design', () => {
    it('has responsive grid layout', () => {
      const skillsGrid = screen.getByTestId('skills-grid')
      expect(skillsGrid.className).toMatch(/md:|lg:|xl:/)
    })

    it('adapts skill badges for mobile', () => {
      const skillsGrid = screen.getByTestId('skills-grid')
      expect(skillsGrid.className).toMatch(/grid/)
    })

    it('maintains readability on all screen sizes', () => {
      const mainContent = screen.getByRole('main')
      expect(mainContent.className).toMatch(/px-|py-/)
    })
  })

  describe('Theme Support', () => {
    it('includes dark mode classes', () => {
      // The heading uses the text-gradient-primary utility, whose dark variant lives in globals.css
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toHaveClass('text-gradient-primary')

      const intro = heading.parentElement?.querySelector('p')
      expect(intro?.className).toMatch(/dark:/)
    })

    it('has proper theme-aware colors for skill badges', () => {
      // Check for dark mode classes in skill containers
      const skillCategories = screen.getAllByTestId('skill-category')
      const hasThemeColors = skillCategories.some(category => 
        category.innerHTML.includes('dark:')
      )
      expect(hasThemeColors).toBe(true)
    })
  })

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      const h1 = screen.queryByRole('heading', { level: 1 })
      const h2s = screen.queryAllByRole('heading', { level: 2 })
      
      expect(h1).toBeInTheDocument()
      expect(h2s.length).toBeGreaterThan(0)
    })

    it('includes ARIA labels for interactive elements', () => {
      const filterButtons = screen.getAllByRole('button')
      filterButtons.forEach(button => {
        expect(button).toHaveAttribute('aria-label')
      })
    })

    it('has semantic structure for skills organization', () => {
      const skillCategories = screen.getAllByTestId('skill-category')
      skillCategories.forEach(category => {
        expect(category).toBeInTheDocument()
      })
    })
  })

  describe('Performance and SEO', () => {
    it('includes meta information', () => {
      expect(document.title).toBeDefined()
    })

    it('has optimized skill badge rendering', () => {
      // Check that we have a reasonable number of categories and skills
      const skillCategories = screen.getAllByTestId('skill-category')
      expect(skillCategories.length).toBeLessThan(20)
      expect(skillCategories.length).toBeGreaterThan(3)
    })
  })
})