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
    
    const cardContent = screen.getByText('Card content')
    const card = cardContent.parentElement
    expect(card).toHaveClass('p-6', 'bg-gray-50', 'border', 'rounded-lg', 'transition-colors')
  })

  it('renders Card with different variants', () => {
    const { rerender } = render(
      <Card variant="outlined">
        <div>Outlined card</div>
      </Card>
    )
    
    let cardContent = screen.getByText('Outlined card')
    let card = cardContent.parentElement
    expect(card).toHaveClass('bg-white', 'border', 'rounded-lg')

    rerender(
      <Card variant="elevated">
        <div>Elevated card</div>
      </Card>
    )
    
    cardContent = screen.getByText('Elevated card')
    card = cardContent.parentElement
    expect(card).toHaveClass('bg-white', 'border', 'shadow-sm', 'rounded-lg')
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