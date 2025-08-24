import { Card, CardHeader, CardContent, CardFooter } from '@/components/Card'
import { CTAButton, DownloadButton, ContactButton } from '@/components/CTAButton'
import { SkillBadge } from '@/components/SkillBadge'
import { getFeaturedCaseStudies } from '@/lib/case-studies'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://steven-gonzalez.com'),
  title: 'Steven Gonzalez - Senior Full-Stack Engineer | PHP, TypeScript, GraphQL',
  description: 'Senior Full-Stack Engineer with 10+ years experience. Specialized in PHP, TypeScript, GraphQL, Laravel, React, and Next.js. Building reliable checkout/POS systems and scaling legacy stacks.',
  keywords: 'Steven Gonzalez, Full-Stack Engineer, PHP, TypeScript, GraphQL, Laravel, React, Next.js, Web Development, Senior Developer',
  authors: [{ name: 'Steven Gonzalez' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://steven-gonzalez.com',
    siteName: 'Steven Gonzalez Portfolio',
    title: 'Steven Gonzalez - Senior Full-Stack Engineer',
    description: 'Senior Full-Stack Engineer with 10+ years experience. Expert in PHP, TypeScript, GraphQL, Laravel, React, and Next.js.',
    images: [
      {
        url: '/images/headshot.svg',
        width: 160,
        height: 160,
        alt: 'Steven Gonzalez - Senior Full-Stack Engineer',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: 'index, follow',
}

export default function Home() {
  const featuredCaseStudies = getFeaturedCaseStudies()

  return (
    <div className="relative min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 mesh-gradient opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.05),transparent_50%)]" />

      <div className="relative py-12 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 mb-32">
          <div className="relative animate-fade-in-up">
            {/* Professional headshot with enhanced styling */}
            <div className="text-center mb-16">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 via-accent-500/20 to-primary-500/20 rounded-full blur-3xl scale-125 animate-pulse-gentle" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400/10 to-accent-400/10 rounded-full blur-2xl scale-110" />
                <Image
                  src="/images/headshot.svg"
                  alt="Steven Gonzalez"
                  width={160}
                  height={160}
                  className="relative rounded-full mx-auto border-4 border-white/80 dark:border-neutral-800/80 shadow-soft-lg backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Main heading with enhanced typography */}
            <div className="text-center mb-12">
              <h1 className="font-display font-black tracking-tight text-6xl md:text-7xl lg:text-8xl xl:text-9xl mb-6 text-gradient-primary animate-fade-in-up">
                Steven Gonzalez
              </h1>
              <div className="h-1.5 w-32 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 mx-auto rounded-full shadow-glow animate-pulse-gentle" />
            </div>

            {/* Enhanced subtitle with better visual hierarchy */}
            <div className="text-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gradient-accent mb-4 max-w-4xl mx-auto">
                Senior Full-Stack Engineer
              </p>
              <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xl lg:text-2xl text-primary-600 dark:text-primary-400 font-semibold">
                <span>PHP</span>
                <span className="text-neutral-400 animate-pulse">•</span>
                <span>TypeScript</span>
                <span className="text-neutral-400 animate-pulse">•</span>
                <span>GraphQL</span>
              </div>
            </div>

            {/* Enhanced description with better typography */}
            <div className="text-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <p className="text-xl md:text-2xl lg:text-3xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-5xl mx-auto font-light">
                I build scalable web applications, develop robust APIs, and create seamless user experiences
                using modern technologies and best practices in full-stack development.
              </p>
            </div>

            {/* Enhanced CTA buttons with better hierarchy */}
            <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 sm:gap-8">
                <CTAButton href="/case-studies" variant="primary" size="lg" className="btn-primary-modern px-8 py-4 text-lg font-semibold">
                  <svg className="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  View Case Studies
                </CTAButton>
                <DownloadButton
                  href="/steven-gonzalez-resume.pdf"
                  filename="Resume"
                  variant="outline"
                  size="lg"
                  className="btn-secondary-modern px-8 py-4 text-lg font-semibold"
                />
                <ContactButton
                  type="linkedin"
                  value="https://www.linkedin.com/in/steven-gonzalez-3999b78/"
                  variant="ghost"
                  size="lg"
                  className="interactive-hover px-8 py-4 text-lg font-semibold rounded-2xl"
                />
              </div>

              {/* Subtle achievement indicators */}
              <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-base text-neutral-500 dark:text-neutral-400">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse-gentle shadow-glow" />
                  <span>10+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse-gentle shadow-glow" style={{ animationDelay: '0.5s' }} />
                  <span>50+ Projects Delivered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse-gentle shadow-glow" style={{ animationDelay: '1s' }} />
                  <span>Team Leadership</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Preview */}
        <section className="relative py-20 mb-24">
          <div className="relative">
            <div className="text-center mb-16 animate-fade-in-up">
              <h2 className="font-display font-bold tracking-tight text-4xl lg:text-5xl xl:text-6xl mb-6 text-gradient-primary">Core Technologies</h2>
              <p className="text-neutral-600 dark:text-neutral-400 text-xl lg:text-2xl max-w-3xl mx-auto font-light">
                Expertise in modern web technologies and full-stack development
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-6 rounded-full shadow-glow" />
            </div>

            {/* Enhanced skill badges with categories */}
            <div className="max-w-5xl mx-auto">
              <div className="grid gap-12 md:gap-16">
                {/* Primary Technologies */}
                <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <h3 className="font-display font-semibold text-2xl lg:text-3xl text-center mb-8 text-neutral-700 dark:text-neutral-300">
                    Primary Stack
                  </h3>
                  <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                    <SkillBadge skill="PHP" level="primary" />
                    <SkillBadge skill="Node.js" level="primary" />
                    <SkillBadge skill="Python" level="primary" />
                    <SkillBadge skill="JavaScript" level="primary" />
                    <SkillBadge skill="TypeScript" level="primary" />
                    <SkillBadge skill="React" level="primary" />
                    <SkillBadge skill="Angular" level="primary" />
                    <SkillBadge skill="GraphQL" level="primary" />
                  </div>
                </div>

                {/* Supporting Technologies */}
                <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <h3 className="font-display font-semibold text-2xl lg:text-3xl text-center mb-8 text-neutral-700 dark:text-neutral-300">
                    Additional Expertise
                  </h3>
                  <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                    <SkillBadge skill="Laravel" level="secondary" />
                    <SkillBadge skill="Symfony" level="secondary" />
                    <SkillBadge skill="Magento" level="secondary" />
                    <SkillBadge skill="Express.js" level="secondary" />
                    <SkillBadge skill="Flask" level="secondary" />
                    <SkillBadge skill="Vue.js" level="secondary" />
                    <SkillBadge skill="Next.js" level="secondary" />
                    <SkillBadge skill="Redis" level="secondary" />
                    <SkillBadge skill="MySQL" level="secondary" />
                    <SkillBadge skill="PostgreSQL" level="secondary" />
                    <SkillBadge skill="MongoDB" level="secondary" />
                    <SkillBadge skill="Docker" level="secondary" />
                    <SkillBadge skill="AWS" level="secondary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Content Section */}
        <section className="py-20">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="font-display font-bold tracking-tight text-4xl lg:text-5xl xl:text-6xl mb-6 text-gradient-primary">
              Recent Work & Progress
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-xl lg:text-2xl max-w-3xl mx-auto font-light">
              Current portfolio development and featured case studies showcasing technical expertise
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-6 rounded-full shadow-glow" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Progress Card with enhanced design */}
            <Card variant="elevated" padding="lg" className="card-modern group card-hover-subtle border-l-4 border-l-success-500 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-gradient-to-br from-success-100 to-success-200 dark:from-success-900/20 dark:to-success-800/20 rounded-xl shadow-soft">
                    <svg className="h-6 w-6 text-success-600 dark:text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display font-bold tracking-tight text-2xl lg:text-3xl">Portfolio Development</h3>
                    <p className="text-success-600 dark:text-success-400 font-semibold text-lg">
                      Phase 1: Foundation & Scaffold — Complete ✅
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-success-50 to-success-100/50 dark:from-success-900/10 dark:to-success-800/10 rounded-xl border border-success-200/50 dark:border-success-800/30">
                    <div className="w-3 h-3 bg-success-500 rounded-full flex-shrink-0"></div>
                    <span className="text-base font-medium">Next.js 15 + TypeScript Foundation</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-success-50 to-success-100/50 dark:from-success-900/10 dark:to-success-800/10 rounded-xl border border-success-200/50 dark:border-success-800/30">
                    <div className="w-3 h-3 bg-success-500 rounded-full flex-shrink-0"></div>
                    <span className="text-base font-medium">Tailwind CSS Design System</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-success-50 to-success-100/50 dark:from-success-900/10 dark:to-success-800/10 rounded-xl border border-success-200/50 dark:border-success-800/30">
                    <div className="w-3 h-3 bg-success-500 rounded-full flex-shrink-0"></div>
                    <span className="text-base font-medium">MDX Infrastructure & Theme System</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-success-50 to-success-100/50 dark:from-success-900/10 dark:to-success-800/10 rounded-xl border border-success-200/50 dark:border-success-800/30">
                    <div className="w-3 h-3 bg-success-500 rounded-full flex-shrink-0"></div>
                    <span className="text-base font-medium">Responsive Layout Components</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <div className="bg-gradient-to-r from-primary-50 to-primary-100/50 dark:from-primary-900/20 dark:to-primary-800/20 p-6 rounded-xl border border-primary-200/50 dark:border-primary-800/30">
                  <p className="text-base font-semibold text-primary-700 dark:text-primary-300">
                    🚀 Ready for Phase 2: Core Pages & Content
                  </p>
                </div>
              </CardFooter>
            </Card>

            {/* Case Studies Card with enhanced design */}
            <Card variant="outlined" padding="lg" className="card-modern group card-hover-subtle border-l-4 border-l-primary-500 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/20 dark:to-primary-800/20 rounded-xl shadow-soft">
                    <svg className="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display font-bold tracking-tight text-2xl lg:text-3xl">Featured Case Studies</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                      Real-world projects demonstrating technical expertise
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {featuredCaseStudies.slice(0, 2).map((caseStudy, index) => {
                    const getCategoryInfo = (caseStudy: typeof caseStudy) => {
                      if (caseStudy.team.toLowerCase().includes('government')) {
                        return { label: 'Government', style: 'from-accent-100 to-accent-200 text-accent-700 dark:from-accent-900/20 dark:to-accent-800/20 dark:text-accent-400 border-accent-200 dark:border-accent-800/30' }
                      }
                      if (caseStudy.team.toLowerCase().includes('enterprise') || caseStudy.team.toLowerCase().includes('platform')) {
                        return { label: 'Enterprise', style: 'from-success-100 to-success-200 text-success-700 dark:from-success-900/20 dark:to-success-800/20 dark:text-success-400 border-success-200 dark:border-success-800/30' }
                      }
                      return { label: 'B2B', style: 'from-primary-100 to-primary-200 text-primary-700 dark:from-primary-900/20 dark:to-primary-800/20 dark:text-primary-400 border-primary-200 dark:border-primary-800/30' }
                    }

                    const categoryInfo = getCategoryInfo(caseStudy)
                    const shortDescription = caseStudy.problem.length > 120 ? caseStudy.problem.substring(0, 120) + '...' : caseStudy.problem

                    return (
                      <CTAButton
                        key={caseStudy.slug}
                        href={`/case-studies/${caseStudy.slug}`}
                        variant="ghost"
                        className="group/item border border-neutral-200 dark:border-neutral-700 rounded-2xl p-6 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:shadow-soft bg-gradient-to-br from-white to-neutral-50/50 dark:from-neutral-900 dark:to-neutral-800/50 w-full text-left h-auto"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-bold text-xl text-primary-700 dark:text-primary-400 group-hover/item:text-primary-600 dark:group-hover/item:text-primary-300 transition-colors">
                            {caseStudy.title.replace(' — ', ' - ')}
                          </h4>
                          <span className={`text-sm bg-gradient-to-r ${categoryInfo.style} px-3 py-1.5 rounded-full font-semibold border flex-shrink-0 ml-4`}>
                            {categoryInfo.label}
                          </span>
                        </div>
                        <p className="text-base text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                          {shortDescription}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {caseStudy.stack.slice(0, 3).map(tech => (
                            <SkillBadge key={tech} skill={tech} level="secondary" />
                          ))}
                          {caseStudy.stack.length > 3 && (
                            <span className="text-sm text-neutral-500 dark:text-neutral-400 px-2 py-1">
                              +{caseStudy.stack.length - 3} more
                            </span>
                          )}
                        </div>
                      </CTAButton>
                    )
                  })}
                </div>
              </CardContent>
              <CardFooter>
                <CTAButton href="/case-studies" variant="outline" className="w-full btn-secondary-modern group-hover:bg-primary-50 dark:group-hover:bg-primary-900/10 transition-colors">
                  <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  View All Case Studies ({featuredCaseStudies.length + 2} Total)
                </CTAButton>
              </CardFooter>
            </Card>
          </div>
        </section>
      </div>
      </div>
    </div>
  )
}