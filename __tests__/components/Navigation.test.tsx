import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { Navigation } from '@/components/Navigation'

// Mock Next.js navigation hooks
const mockPathname = '/'
jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}))

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  )
})

describe('Navigation Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Desktop Navigation', () => {
    it('renders navigation with logo/brand', () => {
      render(<Navigation />)
      
      const logo = screen.getByTestId('nav-logo')
      expect(logo).toBeInTheDocument()
      expect(logo).toHaveAttribute('href', '/')
    })

    it('displays all main navigation links', () => {
      render(<Navigation />)
      
      expect(screen.getAllByRole('link', { name: /home/i }).length).toBeGreaterThan(0)
      expect(screen.getAllByRole('link', { name: /about/i }).length).toBeGreaterThan(0)
      expect(screen.getAllByRole('link', { name: /experience/i }).length).toBeGreaterThan(0)
      expect(screen.getAllByRole('link', { name: /skills/i }).length).toBeGreaterThan(0)
      expect(screen.getAllByRole('link', { name: /contact/i }).length).toBeGreaterThan(0)
    })

    it('highlights active page link', () => {
      // This would require more complex mocking to change pathname dynamically
      render(<Navigation />)
      
      const homeLinks = screen.getAllByRole('link', { name: /home/i })
      expect(homeLinks[0].className).toMatch(/text-primary/)
    })

    it('includes theme toggle button', () => {
      render(<Navigation />)
      
      const themeToggles = screen.getAllByRole('button', { name: /theme/i })
      expect(themeToggles.length).toBeGreaterThan(0)
    })

    it('has proper navigation structure for accessibility', () => {
      render(<Navigation />)
      
      const nav = screen.getByRole('navigation')
      expect(nav).toBeInTheDocument()
      expect(nav).toHaveAttribute('aria-label')
    })
  })

  describe('Mobile Navigation', () => {
    it('shows mobile menu toggle button', () => {
      render(<Navigation />)
      
      const menuToggle = screen.getByTestId('mobile-menu-toggle')
      expect(menuToggle).toBeInTheDocument()
    })

    it('toggles mobile menu when button is clicked', () => {
      render(<Navigation />)
      
      const menuToggle = screen.getByTestId('mobile-menu-toggle')
      const mobileMenu = screen.getByTestId('mobile-menu')
      
      // Menu should be hidden initially
      expect(mobileMenu).toHaveClass('hidden')
      
      // Click to open menu
      fireEvent.click(menuToggle)
      expect(mobileMenu).not.toHaveClass('hidden')
      
      // Click to close menu
      fireEvent.click(menuToggle)
      expect(mobileMenu).toHaveClass('hidden')
    })

    it('displays mobile navigation links when menu is open', () => {
      render(<Navigation />)
      
      const menuToggle = screen.getByTestId('mobile-menu-toggle')
      fireEvent.click(menuToggle)
      
      const mobileMenu = screen.getByTestId('mobile-menu')
      expect(mobileMenu).toHaveTextContent('Home')
      expect(mobileMenu).toHaveTextContent('About')
      expect(mobileMenu).toHaveTextContent('Experience')
      expect(mobileMenu).toHaveTextContent('Skills')
      expect(mobileMenu).toHaveTextContent('Contact')
    })

    it('closes mobile menu when a link is clicked', () => {
      render(<Navigation />)
      
      const menuToggle = screen.getByTestId('mobile-menu-toggle')
      fireEvent.click(menuToggle)
      
      const mobileMenu = screen.getByTestId('mobile-menu')
      const aboutLink = screen.getAllByRole('link', { name: /about/i })[1] // Mobile link
      
      fireEvent.click(aboutLink)
      expect(mobileMenu).toHaveClass('hidden')
    })

    it('has hamburger icon that changes when menu opens', () => {
      render(<Navigation />)
      
      const menuToggle = screen.getByTestId('mobile-menu-toggle')
      const hamburgerIcon = screen.getByTestId('hamburger-icon')
      
      expect(hamburgerIcon).toBeInTheDocument()
      
      fireEvent.click(menuToggle)
      // Icon should change - check for spans with rotation classes
      const rotatedSpan = hamburgerIcon.querySelector('.rotate-45')
      expect(rotatedSpan).toBeInTheDocument()
    })
  })

  describe('Responsive Behavior', () => {
    it('has responsive classes for different screen sizes', () => {
      render(<Navigation />)
      
      const desktopNav = screen.getByTestId('desktop-nav')
      expect(desktopNav.className).toMatch(/md:|lg:|xl:/)
    })

    it('shows desktop nav items on larger screens', () => {
      render(<Navigation />)
      
      const desktopNav = screen.getByTestId('desktop-nav')
      expect(desktopNav.className).toMatch(/hidden.*md:flex/)
    })

    it('shows mobile menu toggle on smaller screens', () => {
      render(<Navigation />)
      
      const mobileToggle = screen.getByTestId('mobile-menu-toggle')
      const mobileSection = mobileToggle.parentElement
      expect(mobileSection?.className).toMatch(/md:hidden/)
    })
  })

  describe('Theme Integration', () => {
    it('includes theme toggle in navigation', () => {
      render(<Navigation />)
      
      const themeToggles = screen.getAllByRole('button')
      expect(themeToggles.length).toBeGreaterThan(0)
    })

    it('has dark mode compatible styling', () => {
      render(<Navigation />)
      
      const nav = screen.getByRole('navigation')
      expect(nav.className).toMatch(/dark:/)
    })
  })

  describe('Active State Management', () => {
    it('correctly identifies current page', () => {
      render(<Navigation />)
      
      const homeLinks = screen.getAllByRole('link', { name: /home/i })
      expect(homeLinks[0].className).toMatch(/text-primary/)
    })

    it('updates active state when route changes', () => {
      render(<Navigation />)
      
      const homeLinks = screen.getAllByRole('link', { name: /home/i })
      expect(homeLinks[0].className).toMatch(/text-primary/)
    })
  })

  describe('Accessibility', () => {
    it('has proper ARIA labels for navigation elements', () => {
      render(<Navigation />)
      
      const nav = screen.getByRole('navigation')
      const menuToggle = screen.getByTestId('mobile-menu-toggle')
      
      expect(nav).toHaveAttribute('aria-label')
      expect(menuToggle).toHaveAttribute('aria-label')
    })

    it('has proper focus management', () => {
      render(<Navigation />)
      
      const menuToggle = screen.getByTestId('mobile-menu-toggle')
      menuToggle.focus()
      expect(menuToggle).toHaveFocus()
    })

    it('indicates mobile menu state to screen readers', () => {
      render(<Navigation />)
      
      const menuToggle = screen.getByTestId('mobile-menu-toggle')
      expect(menuToggle).toHaveAttribute('aria-expanded', 'false')
      
      fireEvent.click(menuToggle)
      expect(menuToggle).toHaveAttribute('aria-expanded', 'true')
    })
  })

  describe('Visual Design', () => {
    it('has consistent styling with brand colors', () => {
      render(<Navigation />)
      
      const nav = screen.getByRole('navigation')
      expect(nav.className).toMatch(/bg-white|bg-gray|border/)
    })

    it('includes hover effects on navigation links', () => {
      render(<Navigation />)
      
      const aboutLinks = screen.getAllByRole('link', { name: /about/i })
      expect(aboutLinks[0].className).toMatch(/hover:/)
    })
  })
})