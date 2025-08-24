import React from 'react'
import { render, screen } from '@testing-library/react'
import { CaseMeta } from '@/components/CaseMeta'

describe('CaseMeta', () => {
  const mockProps = {
    title: 'Test Case Study',
    dateRange: '2023-2024',
    role: 'Senior Developer',
    team: '4 engineers',
    stack: ['React', 'TypeScript', 'Next.js']
  }

  it('renders case study metadata correctly', () => {
    render(<CaseMeta {...mockProps} />)
    
    expect(screen.getByText('Test Case Study')).toBeInTheDocument()
    expect(screen.getByText('2023-2024')).toBeInTheDocument()
    expect(screen.getByText('Senior Developer')).toBeInTheDocument()
    expect(screen.getByText('4 engineers')).toBeInTheDocument()
  })

  it('renders technology stack badges', () => {
    render(<CaseMeta {...mockProps} />)
    
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('Next.js')).toBeInTheDocument()
  })

  it('renders without team when not provided', () => {
    const propsWithoutTeam = { ...mockProps }
    delete propsWithoutTeam.team
    
    render(<CaseMeta {...propsWithoutTeam} />)
    
    expect(screen.queryByText('Team:')).not.toBeInTheDocument()
  })
})