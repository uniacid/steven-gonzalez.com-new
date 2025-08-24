import React from 'react'
import { render, screen } from '@testing-library/react'
import { Card, CardHeader, CardContent, CardFooter } from '@/components/Card'

describe('Card Components', () => {
  it('renders Card with default props', () => {
    render(
      <Card>
        <div>Card content</div>
      </Card>
    )
    
    const card = screen.getByText('Card content').closest('div')
    expect(card).toHaveClass('p-6', 'bg-muted', 'border', 'rounded-lg')
  })

  it('renders Card with different variants', () => {
    const { rerender } = render(
      <Card variant="outlined">
        <div>Outlined card</div>
      </Card>
    )
    
    let card = screen.getByText('Outlined card').closest('div')
    expect(card).toHaveClass('bg-background', 'border')

    rerender(
      <Card variant="elevated">
        <div>Elevated card</div>
      </Card>
    )
    
    card = screen.getByText('Elevated card').closest('div')
    expect(card).toHaveClass('bg-background', 'border', 'shadow-sm')
  })

  it('renders CardHeader, CardContent, and CardFooter', () => {
    render(
      <Card>
        <CardHeader>Header content</CardHeader>
        <CardContent>Content area</CardContent>
        <CardFooter>Footer content</CardFooter>
      </Card>
    )
    
    expect(screen.getByText('Header content')).toBeInTheDocument()
    expect(screen.getByText('Content area')).toBeInTheDocument()
    expect(screen.getByText('Footer content')).toBeInTheDocument()
  })
})