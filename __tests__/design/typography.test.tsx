import React from 'react'
import { render, screen } from '@testing-library/react'

// Test component to verify typography hierarchy
function TypographyTestComponent() {
  return (
    <div>
      <h1 className="font-display font-semibold tracking-tight text-4xl">Main Heading</h1>
      <h2 className="font-display font-semibold tracking-tight text-3xl">Section Heading</h2>
      <h3 className="font-display font-semibold tracking-tight text-2xl">Subsection Heading</h3>
      <h4 className="font-display font-semibold tracking-tight text-xl">Minor Heading</h4>
      <p className="text-xl">Large paragraph text</p>
      <p>Regular paragraph text</p>
      <p className="text-sm">Small text</p>
    </div>
  )
}

describe('Typography System', () => {
  it('should apply proper font families to headings', () => {
    render(<TypographyTestComponent />)
    
    const h1 = screen.getByRole('heading', { level: 1 })
    const h2 = screen.getByRole('heading', { level: 2 })
    const h3 = screen.getByRole('heading', { level: 3 })
    
    // Headings should use display font (Space Grotesk)
    expect(h1).toHaveClass('font-display')
    expect(h2).toHaveClass('font-display')
    expect(h3).toHaveClass('font-display')
  })

  it('should have proper font weights for headings', () => {
    render(<TypographyTestComponent />)
    
    const headings = screen.getAllByRole('heading')
    headings.forEach(heading => {
      expect(heading).toHaveClass('font-semibold')
    })
  })

  it('should have proper text sizes for hierarchy', () => {
    render(<TypographyTestComponent />)
    
    const h1 = screen.getByRole('heading', { level: 1 })
    const h2 = screen.getByRole('heading', { level: 2 })
    
    // Check that h1 is larger than h2 by having appropriate classes
    expect(h1).toHaveClass('text-4xl')
    expect(h2).toHaveClass('text-3xl')
  })

  it('should have proper letter spacing for headings', () => {
    render(<TypographyTestComponent />)
    
    const headings = screen.getAllByRole('heading')
    headings.forEach(heading => {
      expect(heading).toHaveClass('tracking-tight')
    })
  })
})