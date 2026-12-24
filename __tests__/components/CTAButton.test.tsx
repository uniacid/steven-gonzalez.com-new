import React from 'react'
import { render, screen } from '@testing-library/react'
import { CTAButton, DownloadButton, ContactButton } from '@/components/CTAButton'

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href, ...props }: any) => {
    return <a href={href} {...props}>{children}</a>
  }
})

describe('CTAButton Components', () => {
  it('renders CTAButton as button by default', () => {
    render(<CTAButton>Click me</CTAButton>)
    
    const button = screen.getByRole('button', { name: 'Click me' })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass('bg-gradient-to-r', 'from-primary-600', 'via-primary-500', 'to-primary-600', 'text-white')
  })

  it('renders CTAButton as link when href provided', () => {
    render(<CTAButton href="/test">Go to test</CTAButton>)
    
    const link = screen.getByRole('link', { name: 'Go to test' })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/test')
  })

  it('renders DownloadButton with download icon', () => {
    render(<DownloadButton href="/resume.pdf" filename="Resume" />)
    
    const button = screen.getByRole('link', { name: /Download Resume/ })
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('href', '/resume.pdf')
    expect(button).toHaveAttribute('download')
  })

  it('does not mark ordinary external links as downloads', () => {
    render(<CTAButton href="https://example.com" external>External</CTAButton>)

    const link = screen.getByRole('link', { name: 'External' })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).not.toHaveAttribute('download')
  })

  it('renders ContactButton for email', () => {
    render(<ContactButton type="email" value="test@example.com" />)
    
    const button = screen.getByRole('link', { name: /Send Email/ })
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('href', 'mailto:test@example.com')
  })

  it('renders ContactButton for phone', () => {
    render(<ContactButton type="phone" value="+1234567890" />)
    
    const button = screen.getByRole('link', { name: /Call Now/ })
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('href', 'tel:+1234567890')
  })
})