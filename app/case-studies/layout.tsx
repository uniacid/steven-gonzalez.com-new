import Link from 'next/link'

export default function CaseStudyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <article className="py-12">
      <div className="max-w-4xl mx-auto px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center text-sm text-muted-foreground mb-8">
          <Link 
            href="/case-studies" 
            className="flex items-center gap-2 hover:text-foreground transition-colors"
          >
            ← Back to Case Studies
          </Link>
        </nav>

        {/* Case Study Content */}
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          {children}
        </div>

        {/* Call to Action Footer */}
        <footer className="mt-16 pt-8 border-t border-border">
          <div className="text-center">
            <h3 className="font-display font-semibold text-xl mb-4">
              Interested in working together?
            </h3>
            <p className="text-muted-foreground mb-6">
              I&apos;m always open to discussing new opportunities and interesting projects.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </footer>
      </div>
    </article>
  )
}