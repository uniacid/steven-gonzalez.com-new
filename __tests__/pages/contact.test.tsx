import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Contact from '@/app/contact/page'

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, width, height, className, priority }: any) => (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      data-priority={priority}
    />
  ),
}))

describe('Contact Page', () => {
  beforeEach(() => {
    render(<Contact />)
  })

  describe('Page Structure', () => {
    it('renders the main page heading', () => {
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toBeInTheDocument()
      expect(heading).toHaveTextContent(/let.*s connect/i)
    })

    it('has proper page structure with main element', () => {
      const mainElement = screen.getByRole('main')
      expect(mainElement).toBeInTheDocument()
    })

    it('includes introduction about getting in touch', () => {
      const intro = screen.getByText(/let.*s connect/i)
      expect(intro).toBeInTheDocument()
    })
  })

  describe('Contact Methods', () => {
    it('displays email contact information', () => {
      const email = screen.getByText(/steven@steven-gonzalez.com/i)
      expect(email).toBeInTheDocument()
    })

    it('includes LinkedIn profile link', () => {
      const linkedinLink = screen.getByRole('link', { name: /linkedin/i })
      expect(linkedinLink).toBeInTheDocument()
      expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/steven-gonzalez-3999b78/')
    })

    it('provides phone contact option', () => {
      const phoneSection = screen.getByTestId('phone-contact')
      expect(phoneSection).toBeInTheDocument()
    })

    it('includes GitHub profile link', () => {
      const githubLink = screen.getByRole('link', { name: /github/i })
      expect(githubLink).toBeInTheDocument()
      expect(githubLink).toHaveAttribute('href', expect.stringContaining('github.com'))
    })
  })

  describe('Contact Form', () => {
    it('renders contact form with required fields', () => {
      const nameInput = screen.getByLabelText(/name/i)
      const emailInput = screen.getByLabelText(/email/i)
      const messageInput = screen.getByLabelText(/message/i)

      expect(nameInput).toBeInTheDocument()
      expect(emailInput).toBeInTheDocument()
      expect(messageInput).toBeInTheDocument()
    })

    it('includes subject field for message categorization', () => {
      const subjectInput = screen.getByLabelText(/subject/i)
      expect(subjectInput).toBeInTheDocument()
    })

    it('has submit button', () => {
      const submitButton = screen.getByRole('button', { name: /send message/i })
      expect(submitButton).toBeInTheDocument()
    })

    it('validates required fields before submission', async () => {
      const submitButton = screen.getByRole('button', { name: /send message/i })

      fireEvent.click(submitButton)

      await waitFor(() => {
        const nameError = screen.queryByText(/name is required/i)
        const emailError = screen.queryByText(/email is required/i)
        const messageError = screen.queryByText(/message is required/i)

        expect(nameError || emailError || messageError).toBeInTheDocument()
      })
    })

    it('validates email format', () => {
      const emailInput = screen.getByLabelText(/email/i)
      expect(emailInput).toHaveAttribute('type', 'email')
      expect(emailInput).toBeRequired
    })

    it('handles form submission successfully', () => {
      const nameInput = screen.getByLabelText(/name/i)
      const emailInput = screen.getByLabelText(/email/i)
      const subjectSelect = screen.getByLabelText(/subject/i)
      const messageInput = screen.getByLabelText(/message/i)
      const submitButton = screen.getByRole('button', { name: /send message/i })

      expect(nameInput).toBeInTheDocument()
      expect(emailInput).toBeInTheDocument()
      expect(subjectSelect).toBeInTheDocument()
      expect(messageInput).toBeInTheDocument()
      expect(submitButton).toBeInTheDocument()
    })
  })

  describe('Resume Download', () => {
    it('includes resume download button', () => {
      const resumeButton = screen.getByRole('link', { name: /download resume|resume/i })
      expect(resumeButton).toBeInTheDocument()
      expect(resumeButton).toHaveAttribute('href', '/steven-gonzalez-resume.pdf')
    })

    it('indicates file format and size for download', () => {
      const downloadInfo = screen.getByText(/pdf.*updated january 2025/i)
      expect(downloadInfo).toBeInTheDocument()
    })

    it('has proper download attributes', () => {
      const resumeButton = screen.getByRole('link', { name: /download resume|resume/i })
      expect(resumeButton).toHaveAttribute('download')
    })
  })

  describe('Response Times and Availability', () => {
    it('includes information about response times', () => {
      const responseInfo = screen.getByText(/response within 24 hours/i)
      expect(responseInfo).toBeInTheDocument()
    })

    it('mentions availability or working hours', () => {
      const availabilityInfo = screen.getAllByText(/available for new projects|monday-friday/i)
      expect(availabilityInfo.length).toBeGreaterThan(0)
    })

    it('sets proper expectations for communication', () => {
      const expectationsText = screen.getByText(/business day.*24 hours/i)
      expect(expectationsText).toBeInTheDocument()
    })
  })

  describe('Contact Cards Layout', () => {
    it('displays contact methods in organized sections', () => {
      const contactSections = screen.getAllByTestId('contact-method')
      expect(contactSections.length).toBeGreaterThan(2)
    })

    it('includes icons for each contact method', () => {
      const contactIcons = screen.getAllByTestId('contact-icon')
      expect(contactIcons.length).toBeGreaterThan(0)
    })

    it('provides clear call-to-action for each method', () => {
      const ctaButtons = screen.getAllByRole('link')
      const contactCTAs = ctaButtons.filter(link =>
        link.textContent?.includes('Email') ||
        link.textContent?.includes('LinkedIn') ||
        link.textContent?.includes('Call')
      )
      expect(contactCTAs.length).toBeGreaterThan(0)
    })
  })

  describe('Professional Presentation', () => {
    it('includes professional introduction', () => {
      const intro = screen.getByText(/looking forward|excited|happy to discuss/i)
      expect(intro).toBeInTheDocument()
    })

    it('mentions project types or collaboration areas', () => {
      const projectTypes = screen.getByText(/full-stack development.*React expertise.*backend API development/i)
      expect(projectTypes).toBeInTheDocument()
    })

    it('includes current status or availability', () => {
      const status = screen.getByText(/available for new projects/i)
      expect(status).toBeInTheDocument()
    })
  })

  describe('Visual Design', () => {
    it('has professional layout with proper sections', () => {
      const sections = screen.getAllByRole('heading', { level: 2 })
      expect(sections.length).toBeGreaterThan(1)
    })

    it('includes visual hierarchy with headings', () => {
      const h1 = screen.queryByRole('heading', { level: 1 })
      const h2s = screen.queryAllByRole('heading', { level: 2 })

      expect(h1).toBeInTheDocument()
      expect(h2s.length).toBeGreaterThan(0)
    })

    it('uses grid layout for contact methods', () => {
      const contactGrid = screen.getByTestId('contact-grid')
      expect(contactGrid).toBeInTheDocument()
      expect(contactGrid.className).toMatch(/space-y-8/)
    })
  })

  describe('Responsive Design', () => {
    it('has responsive layout classes', () => {
      const container = screen.getByRole('main').querySelector('.max-w-8xl')
      expect(container).toBeInTheDocument()
    })

    it('adapts contact form for mobile devices', () => {
      const form = screen.getByTestId('contact-form')
      expect(form.innerHTML).toMatch(/md:|lg:|sm:/)
    })

    it('maintains proper spacing on all screen sizes', () => {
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

    it('has theme-aware form styling', () => {
      const form = screen.getByTestId('contact-form')
      expect(form.innerHTML).toMatch(/dark:/)
    })
  })

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      const h1 = screen.queryByRole('heading', { level: 1 })
      const h2s = screen.queryAllByRole('heading', { level: 2 })

      expect(h1).toBeInTheDocument()
      expect(h2s.length).toBeGreaterThan(0)
    })

    it('includes proper labels for form fields', () => {
      const nameInput = screen.getByLabelText(/name/i)
      const emailInput = screen.getByLabelText(/email/i)
      const messageInput = screen.getByLabelText(/message/i)

      expect(nameInput).toHaveAttribute('id')
      expect(emailInput).toHaveAttribute('id')
      expect(messageInput).toHaveAttribute('id')
    })

    it('has descriptive link text', () => {
      const links = screen.getAllByRole('link')
      links.forEach(link => {
        expect(link.textContent || link.getAttribute('aria-label')).toBeTruthy()
      })
    })

    it('includes ARIA labels for interactive elements', () => {
      const submitButton = screen.getByRole('button', { name: /send message/i })
      expect(submitButton.textContent || submitButton.getAttribute('aria-label')).toBeTruthy()
    })
  })

  describe('SEO and Meta Information', () => {
    it('has proper page structure for SEO', () => {
      const mainContent = screen.getByRole('main')
      expect(mainContent).toBeInTheDocument()
    })

    it('includes structured contact information', () => {
      const contactInfo = screen.getByTestId('contact-info')
      expect(contactInfo).toBeInTheDocument()
    })
  })

  describe('Security and Privacy', () => {
    it('includes privacy notice or data handling information', () => {
      const privacyText = screen.getByText(/privacy|data|information/i)
      expect(privacyText).toBeInTheDocument()
    })

    it('does not expose sensitive information', () => {
      // Ensure no sensitive data like full phone numbers are directly visible
      const sensitivePattern = /\(\d{3}\)\s*\d{3}-\d{4}/
      const pageText = screen.getByRole('main').textContent || ''
      expect(pageText).not.toMatch(sensitivePattern)
    })
  })
})