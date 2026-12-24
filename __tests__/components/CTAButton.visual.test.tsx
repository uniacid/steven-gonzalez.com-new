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
    expect(button).toHaveClass('h-9', 'px-4', 'text-sm', 'rounded-xl')

    rerender(<CTAButton size="md">Medium Button</CTAButton>)
    button = screen.getByRole('button')
    expect(button).toHaveClass('h-11', 'px-6', 'rounded-xl')

    rerender(<CTAButton size="lg">Large Button</CTAButton>)
    button = screen.getByRole('button')
    expect(button).toHaveClass('h-14', 'px-8', 'text-lg', 'rounded-2xl')
  })

  it('should have proper styling classes for different variants', () => {
    const { rerender } = render(<CTAButton variant="primary">Primary</CTAButton>)
    let button = screen.getByRole('button')
    expect(button).toHaveClass('bg-gradient-to-r', 'from-primary-600', 'via-primary-500', 'to-primary-600', 'text-white')

    rerender(<CTAButton variant="secondary">Secondary</CTAButton>)
    button = screen.getByRole('button')
    expect(button).toHaveClass('bg-gradient-to-r', 'from-neutral-100', 'via-white', 'to-neutral-100', 'text-neutral-900')

    rerender(<CTAButton variant="outline">Outline</CTAButton>)
    button = screen.getByRole('button')
    expect(button).toHaveClass('border', 'border-neutral-300', 'bg-white/80', 'text-neutral-700')
  })

  it('should have base styling classes applied', () => {
    render(<CTAButton>Test Button</CTAButton>)
    const button = screen.getByRole('button')
    
    expect(button).toHaveClass(
      'inline-flex',
      'items-center', 
      'justify-center',
      'font-medium',
      'transition-colors'
    )
    // The size classes own the corner radius (tailwind-merge drops the base rounded-md)
    expect(button).toHaveClass('rounded-xl')
    expect(button).not.toHaveClass('rounded-md')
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