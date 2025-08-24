import { ReactNode } from 'react'

interface CaseSectionProps {
  title: string
  icon?: string
  children: ReactNode
}

export function CaseSection({ title, icon, children }: CaseSectionProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        {icon && <span className="text-2xl">{icon}</span>}
        <h2>{title}</h2>
      </div>
      <div className="prose-custom max-w-none">
        {children}
      </div>
    </section>
  )
}