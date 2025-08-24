import type { MDXComponents } from 'mdx/types'
import { CaseMeta } from './components/CaseMeta'
import { CaseSection } from './components/CaseSection'
import { SkillBadge } from './components/SkillBadge'
import { CaseStudyHero } from './components/CaseStudyHero'
import { TechnicalDetails } from './components/TechnicalDetails'
import { ResultsShowcase } from './components/ResultsShowcase'
import { RelatedCaseStudies } from './components/RelatedCaseStudies'
import { ProjectGallery } from './components/ProjectGallery'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    CaseMeta,
    CaseSection,
    SkillBadge,
    CaseStudyHero,
    TechnicalDetails,
    ResultsShowcase,
    RelatedCaseStudies,
    ProjectGallery,
    // Customize default HTML elements with our design system
    h1: (props) => <h1 className="font-display font-semibold tracking-tight text-4xl mb-6" {...props} />,
    h2: (props) => <h2 className="font-display font-semibold tracking-tight text-3xl mb-4 mt-12 first:mt-0" {...props} />,
    h3: (props) => <h3 className="font-display font-semibold tracking-tight text-2xl mb-3 mt-8 first:mt-0" {...props} />,
    h4: (props) => <h4 className="mb-2 mt-6 first:mt-0" {...props} />,
    p: (props) => <p className="mb-4 leading-7" {...props} />,
    ul: (props) => <ul className="mb-4 ml-6 list-disc space-y-2" {...props} />,
    ol: (props) => <ol className="mb-4 ml-6 list-decimal space-y-2" {...props} />,
    li: (props) => <li className="leading-7" {...props} />,
    blockquote: (props) => (
      <blockquote className="border-l-4 border-accent pl-4 italic text-muted-foreground mb-4" {...props} />
    ),
    code: (props) => (
      <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
    ),
    pre: (props) => (
      <pre className="bg-muted border border-border rounded-lg p-4 overflow-x-auto mb-4" {...props} />
    ),
    hr: (props) => <hr className="border-border my-8" {...props} />,
    ...components,
  }
}