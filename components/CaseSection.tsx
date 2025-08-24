import { ReactNode } from 'react'

interface CaseSectionProps {
  title: string
  icon?: string
  children: ReactNode
}

export function CaseSection({ title, icon, children }: CaseSectionProps) {
  return (
    <section className="mb-16">
      <div className="card-modern p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500">
        <div className="flex items-center gap-4 mb-8">
          {icon && (
            <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl flex items-center justify-center shadow-soft">
              <span className="text-2xl">{icon}</span>
            </div>
          )}
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gradient-primary">{title}</h2>
        </div>
        <div className="prose-custom max-w-none">
          {children}
        </div>
      </div>
    </section>
  )
}