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
        <nav className="flex items-center text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link 
                href="/" 
                className="hover:text-foreground transition-colors"
              >
                Home
              </Link>
            </li>
            <li className="flex items-center">
              <span className="mx-2">/</span>
              <Link 
                href="/case-studies" 
                className="hover:text-foreground transition-colors"
              >
                Case Studies
              </Link>
            </li>
            <li className="flex items-center">
              <span className="mx-2">/</span>
              <span className="text-foreground font-medium">Current Study</span>
            </li>
          </ol>
          <div className="ml-auto">
            <Link 
              href="/case-studies" 
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              ← Back to all studies
            </Link>
          </div>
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