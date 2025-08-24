import React from 'react'
import { render, screen } from '@testing-library/react'
import { CTAButton, DownloadButton, ContactButton } from '@/components/CTAButton'

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href, ...props }: any) => {
    return <a href={href} {...props}>{children}</a>
  }
})

describe('CTAButton Visual Styling', () => {
  it('should have proper size classes for different variants', () => {
    const { rerender } = render(<CTAButton size="sm">Small Button</CTAButton>)
    let button = screen.getByRole('button')
    expect(button).toHaveClass('h-8', 'px-3', 'text-sm')

    rerender(<CTAButton size="md">Medium Button</CTAButton>)
    button = screen.getByRole('button')
    expect(button).toHaveClass('h-10', 'px-4')

    rerender(<CTAButton size="lg">Large Button</CTAButton>)
    button = screen.getByRole('button')
    expect(button).toHaveClass('h-12', 'px-6', 'text-lg')
  })

  it('should have proper styling classes for different variants', () => {
    const { rerender } = render(<CTAButton variant="primary">Primary</CTAButton>)
    let button = screen.getByRole('button')
    expect(button).toHaveClass('bg-primary-600', 'text-white')

    rerender(<CTAButton variant="secondary">Secondary</CTAButton>)
    button = screen.getByRole('button')
    expect(button).toHaveClass('bg-gray-100', 'text-gray-900')

    rerender(<CTAButton variant="outline">Outline</CTAButton>)
    button = screen.getByRole('button')
    expect(button).toHaveClass('border', 'border-gray-300', 'bg-transparent')
  })

  it('should have base styling classes applied', () => {
    render(<CTAButton>Test Button</CTAButton>)
    const button = screen.getByRole('button')
    
    expect(button).toHaveClass(
      'inline-flex',
      'items-center', 
      'justify-center',
      'font-medium',
      'transition-colors',
      'rounded-md'
    )
  })

  it('should not have oversized or incorrect display properties', () => {
    render(<CTAButton>Test Button</CTAButton>)
    const button = screen.getByRole('button')
    
    // Should not have block or width classes that make it oversized
    expect(button).not.toHaveClass('block', 'w-full', 'w-screen')
    // Should have proper inline-flex for correct sizing
    expect(button).toHaveClass('inline-flex')
  })

  it('should render DownloadButton with proper icon and styling', () => {
    render(<DownloadButton href="/test.pdf" filename="Test" />)
    const button = screen.getByRole('link')
    
    expect(button).toHaveClass('inline-flex', 'items-center')
    expect(screen.getByText('Download Test')).toBeInTheDocument()
  })

  it('should render ContactButton with proper icon and styling', () => {
    render(<ContactButton type="email" value="test@example.com" />)
    const button = screen.getByRole('link')
    
    expect(button).toHaveClass('inline-flex', 'items-center')
    expect(screen.getByText('Send Email')).toBeInTheDocument()
  })
})