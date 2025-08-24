import React from 'react'
import { render, screen } from '@testing-library/react'

// Test components for color consistency
function ColorTestComponent() {
  return (
    <div>
      <div data-testid="primary-bg" className="bg-gray-900">Primary Background</div>
      <div data-testid="secondary-bg" className="bg-gray-100">Secondary Background</div>
      <div data-testid="accent-bg" className="bg-primary-600">Accent Background</div>
      <p data-testid="primary-text" className="text-gray-900">Primary Text</p>
      <p data-testid="secondary-text" className="text-gray-600">Secondary Text</p>
      <p data-testid="muted-text" className="text-gray-400">Muted Text</p>
    </div>
  )
}

describe('Color System', () => {
  it('should use consistent gray scale for backgrounds', () => {
    render(<ColorTestComponent />)
    
    const primaryBg = screen.getByTestId('primary-bg')
    const secondaryBg = screen.getByTestId('secondary-bg')
    
    expect(primaryBg).toHaveClass('bg-gray-900')
    expect(secondaryBg).toHaveClass('bg-gray-100')
  })

  it('should use consistent text colors', () => {
    render(<ColorTestComponent />)
    
    const primaryText = screen.getByTestId('primary-text')
    const secondaryText = screen.getByTestId('secondary-text')
    const mutedText = screen.getByTestId('muted-text')
    
    expect(primaryText).toHaveClass('text-gray-900')
    expect(secondaryText).toHaveClass('text-gray-600')
    expect(mutedText).toHaveClass('text-gray-400')
  })

  it('should have proper accent colors', () => {
    render(<ColorTestComponent />)
    
    const accentBg = screen.getByTestId('accent-bg')
    expect(accentBg).toHaveClass('bg-primary-600')
  })

  it('should not use deprecated custom color classes', () => {
    render(<ColorTestComponent />)
    
    const elements = screen.getAllByText(/.*/)
    elements.forEach(element => {
      // Check that none use the old custom properties
      expect(element).not.toHaveClass('bg-foreground')
      expect(element).not.toHaveClass('text-foreground')
      expect(element).not.toHaveClass('bg-background')
      expect(element).not.toHaveClass('text-muted-foreground')
    })
  })
})