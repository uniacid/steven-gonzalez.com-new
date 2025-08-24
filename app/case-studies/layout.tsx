import Link from 'next/link'

export default function CaseStudyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.04),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(6,182,212,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_70%,rgba(6,182,212,0.04),transparent_50%)]" />
      
      <article className="relative py-16 px-8">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb Navigation */}
          <nav className="mb-12 animate-fade-in-up" aria-label="Breadcrumb">
            <div className="card-modern p-6 shadow-soft">
              <ol className="flex items-center space-x-3 text-base">
                <li>
                  <Link 
                    href="/" 
                    className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-neutral-400 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <Link 
                    href="/case-studies" 
                    className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
                  >
                    Case Studies
                  </Link>
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-neutral-400 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="text-neutral-900 dark:text-neutral-100 font-semibold">Current Study</span>
                </li>
              </ol>
              <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-700">
                <Link 
                  href="/case-studies" 
                  className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to All Studies
                </Link>
              </div>
            </div>
          </div>

          {/* Case Study Content */}
          <div className="prose-custom max-w-none animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {children}
          </div>

          {/* Call to Action Footer */}
          <footer className="mt-24 pt-16 border-t border-neutral-200/50 dark:border-neutral-700/50 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="card-modern p-12 shadow-soft hover:shadow-soft-lg transition-all duration-500 bg-gradient-to-br from-primary-50/80 to-accent-50/80 dark:from-primary-900/20 dark:to-accent-900/20 border border-primary-200/50 dark:border-primary-800/30">
                <h3 className="font-display font-bold text-3xl lg:text-4xl mb-6 text-gradient-primary">
                  Interested in Working Together?
                </h3>
                <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                  I&apos;m always open to discussing new opportunities and interesting projects. Let&apos;s explore how we can work together.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <CTAButton
                    href="/contact"
                    variant="primary"
                    size="lg"
                    className="btn-primary-modern px-8 py-4 text-lg font-semibold"
                  >
                    <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Get In Touch
                  </CTAButton>
                  <CTAButton
                    href="/case-studies"
                    variant="outline"
                    size="lg"
                    className="btn-secondary-modern px-8 py-4 text-lg font-semibold"
                  >
                    <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    View All Studies
                  </CTAButton>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </article>
    </div>
          </div>
        </footer>
      </div>
    </article>
  )
}