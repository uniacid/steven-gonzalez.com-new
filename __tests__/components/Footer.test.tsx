import React from 'react'
import { render, screen } from '@testing-library/react'
import { Footer } from '@/components/Footer'

describe('Footer Component', () => {
  beforeEach(() => {
    render(<Footer />)
  })

  describe('Footer Structure', () => {
    it('renders footer element with proper semantic structure', () => {
      const footer = screen.getByRole('contentinfo')
      expect(footer).toBeInTheDocument()
    })

    it('has consistent styling with site theme', () => {
      const footer = screen.getByRole('contentinfo')
      expect(footer.className).toMatch(/bg-|border-|dark:/)
    })
  })

  describe('Social Links', () => {
    it('includes LinkedIn profile link', () => {
      const linkedinLink = screen.getByRole('link', { name: /linkedin/i })
      expect(linkedinLink).toBeInTheDocument()
      expect(linkedinLink).toHaveAttribute('href', 'https://linkedin.com/in/stevengonzalez')
      expect(linkedinLink).toHaveAttribute('target', '_blank')
      expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer')
    })

    it('includes GitHub profile link', () => {
      const githubLink = screen.getByRole('link', { name: /github/i })
      expect(githubLink).toBeInTheDocument()
      expect(githubLink).toHaveAttribute('href', expect.stringContaining('github.com'))
      expect(githubLink).toHaveAttribute('target', '_blank')
    })

    it('includes email contact link', () => {
      const emailLink = screen.getByRole('link', { name: /email/i })
      expect(emailLink).toBeInTheDocument()
      expect(emailLink).toHaveAttribute('href', 'mailto:steven@steven-gonzalez.com')
    })

    it('has social icons with proper accessibility', () => {
      const socialLinks = screen.getAllByTestId(/social-link/)
      expect(socialLinks.length).toBeGreaterThan(0)
      
      socialLinks.forEach(link => {
        expect(link).toHaveAttribute('aria-label')
      })
    })
  })

  describe('Copyright and Legal', () => {
    it('displays current year in copyright notice', () => {
      const currentYear = new Date().getFullYear()
      const copyright = screen.getByText(new RegExp(`© ${currentYear}`))
      expect(copyright).toBeInTheDocument()
    })

    it('includes Steven Gonzalez name in copyright', () => {
      const copyright = screen.getAllByText(/steven gonzalez/i)
      expect(copyright.length).toBeGreaterThan(0)
    })

    it('includes all rights reserved text', () => {
      const rightsText = screen.getByText(/all rights reserved/i)
      expect(rightsText).toBeInTheDocument()
    })
  })

  describe('Additional Footer Content', () => {
    it('includes professional tagline or description', () => {
      const tagline = screen.getByText(/senior full-stack engineer|php.*typescript|technology/i)
      expect(tagline).toBeInTheDocument()
    })

    it('displays location information', () => {
      const location = screen.getAllByText(/california.*remote/i)
      expect(location.length).toBeGreaterThan(0)
    })
  })

  describe('Quick Links', () => {
    it('includes quick navigation links', () => {
      const aboutLink = screen.getByRole('link', { name: /about/i })
      const contactLink = screen.getByRole('link', { name: /contact/i })
      
      expect(aboutLink).toBeInTheDocument()
      expect(contactLink).toBeInTheDocument()
    })

    it('includes resume download link', () => {
      const resumeLink = screen.getByRole('link', { name: /resume/i })
      expect(resumeLink).toBeInTheDocument()
      expect(resumeLink).toHaveAttribute('href', '/steven-gonzalez-resume.pdf')
    })
  })

  describe('Responsive Design', () => {
    it('has responsive layout classes', () => {
      const footerContent = screen.getByTestId('footer-content')
      expect(footerContent.className).toMatch(/sm:|md:|lg:/)
    })

    it('adapts content layout for different screen sizes', () => {
      const footerContent = screen.getByTestId('footer-content')
      expect(footerContent.innerHTML).toMatch(/grid.*md:grid-cols/)
    })
  })

  describe('Theme Support', () => {
    it('includes dark mode styling', () => {
      const footer = screen.getByRole('contentinfo')
      expect(footer.className).toMatch(/dark:/)
    })

    it('has theme-aware text and background colors', () => {
      const footer = screen.getByRole('contentinfo')
      expect(footer.innerHTML).toMatch(/dark:text-|dark:bg-/)
    })
  })

  describe('Accessibility', () => {
    it('has proper landmark role', () => {
      const footer = screen.getByRole('contentinfo')
      expect(footer.tagName).toBe('FOOTER')
    })

    it('includes descriptive link text', () => {
      const links = screen.getAllByRole('link')
      links.forEach(link => {
        const hasAccessibleName = link.textContent || link.getAttribute('aria-label')
        expect(hasAccessibleName).toBeTruthy()
      })
    })

    it('maintains proper contrast ratios', () => {
      const footerContent = screen.getByTestId('footer-content')
      expect(footerContent.innerHTML).toMatch(/text-gray-/)
    })
  })

  describe('Visual Design', () => {
    it('has professional appearance with proper spacing', () => {
      const footerContent = screen.getByTestId('footer-content')
      expect(footerContent.className).toMatch(/py-|px-/)
    })

    it('includes border or visual separation', () => {
      const footer = screen.getByRole('contentinfo')
      expect(footer.className).toMatch(/border-t|shadow/)
    })

    it('uses consistent typography', () => {
      const footerContent = screen.getByTestId('footer-content')
      expect(footerContent.innerHTML).toMatch(/text-sm|text-xs/)
    })
  })
})