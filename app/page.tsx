import React from 'react'
import { Card, CardHeader, CardContent, CardFooter } from '@/components/Card'
import { CTAButton, DownloadButton, ContactButton } from '@/components/CTAButton'
import { SkillBadge } from '@/components/SkillBadge'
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
  return (
    <div className="py-12 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 mb-24">
          {/* Background gradient for visual depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary-50/30 to-transparent dark:from-primary-900/10 dark:to-transparent pointer-events-none" />
          
          <div className="relative">
            {/* Professional headshot with enhanced styling */}
            <div className="text-center mb-12">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-primary-500/10 rounded-full blur-2xl scale-110" />
                <Image
                  src="/images/headshot.svg"
                  alt="Steven Gonzalez"
                  width={160}
                  height={160}
                  className="relative rounded-full mx-auto border-4 border-white dark:border-gray-800 shadow-xl"
                />
              </div>
            </div>
            
            {/* Main heading with enhanced typography */}
            <div className="text-center mb-8">
              <h1 className="font-display font-bold tracking-tight text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-gray-100 dark:via-white dark:to-gray-100 bg-clip-text text-transparent">
                Steven Gonzalez
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
            </div>
            
            {/* Enhanced subtitle with better visual hierarchy */}
            <div className="text-center mb-8">
              <p className="text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300 mb-3 max-w-3xl mx-auto">
                Senior Full-Stack Engineer
              </p>
              <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 text-lg text-primary-600 dark:text-primary-400 font-medium">
                <span>PHP</span>
                <span className="text-gray-400">•</span>
                <span>TypeScript</span>
                <span className="text-gray-400">•</span>
                <span>GraphQL</span>
              </div>
            </div>
            
            {/* Enhanced description with better typography */}
            <div className="text-center mb-12">
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-4xl mx-auto">
                I build reliable checkout/POS systems, scale legacy stacks, and mentor teams to deliver 
                high-performance web applications with modern development practices.
              </p>
            </div>

            {/* Enhanced CTA buttons with better hierarchy */}
            <div className="text-center">
              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6">
                <CTAButton href="/case-studies/test-mdx" variant="primary" size="lg" className="transform hover:scale-105 transition-transform duration-200">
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
                  className="transform hover:scale-105 transition-transform duration-200"
                />
                <ContactButton 
                  type="linkedin" 
                  value="https://linkedin.com/in/stevengonzalez" 
                  variant="ghost" 
                  size="lg"
                  className="transform hover:scale-105 transition-transform duration-200"
                />
              </div>
              
              {/* Subtle achievement indicators */}
              <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success-500 rounded-full" />
                  <span>10+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success-500 rounded-full" />
                  <span>50+ Projects Delivered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success-500 rounded-full" />
                  <span>Team Leadership</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Preview */}
        <section className="relative py-16 mb-20">
          {/* Section background with subtle pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-50/50 to-white/50 dark:from-gray-900/50 dark:to-gray-800/50" />
          
          <div className="relative">
            <div className="text-center mb-12">
              <h2 className="font-display font-semibold tracking-tight text-3xl lg:text-4xl mb-4">Core Technologies</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                Expertise in modern web technologies and full-stack development
              </p>
              <div className="h-0.5 w-16 bg-primary-500 mx-auto mt-4 rounded-full" />
            </div>
            
            {/* Enhanced skill badges with categories */}
            <div className="max-w-5xl mx-auto">
              <div className="grid gap-8 md:gap-12">
                {/* Primary Technologies */}
                <div>
                  <h3 className="font-display font-medium text-xl text-center mb-6 text-gray-700 dark:text-gray-300">
                    Primary Stack
                  </h3>
                  <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                    <SkillBadge skill="PHP 8" level="primary" />
                    <SkillBadge skill="TypeScript" level="primary" />
                    <SkillBadge skill="GraphQL" level="primary" />
                    <SkillBadge skill="Laravel" level="primary" />
                    <SkillBadge skill="React" level="primary" />
                    <SkillBadge skill="Next.js" level="primary" />
                  </div>
                </div>
                
                {/* Supporting Technologies */}
                <div>
                  <h3 className="font-display font-medium text-xl text-center mb-6 text-gray-700 dark:text-gray-300">
                    Additional Expertise
                  </h3>
                  <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                    <SkillBadge skill="Vue.js" level="secondary" />
                    <SkillBadge skill="Angular" level="secondary" />
                    <SkillBadge skill="MySQL" level="secondary" />
                    <SkillBadge skill="PostgreSQL" level="secondary" />
                    <SkillBadge skill="Docker" level="secondary" />
                    <SkillBadge skill="AWS" level="secondary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Content Section */}
        <section className="py-16">
          <div className="text-center mb-16">
            <h2 className="font-display font-semibold tracking-tight text-3xl lg:text-4xl mb-4">
              Recent Work & Progress
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Current portfolio development and featured case studies showcasing technical expertise
            </p>
            <div className="h-0.5 w-16 bg-primary-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Progress Card with enhanced design */}
            <Card variant="elevated" padding="lg" className="group hover:shadow-2xl transition-all duration-300 border-l-4 border-l-success-500">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-success-100 dark:bg-success-900/20 rounded-lg">
                    <svg className="h-6 w-6 text-success-600 dark:text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold tracking-tight text-2xl">Portfolio Development</h3>
                    <p className="text-success-600 dark:text-success-400 font-medium">
                      Phase 1: Foundation & Scaffold — Complete ✅
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-success-50 dark:bg-success-900/10 rounded-lg">
                    <div className="w-3 h-3 bg-success-500 rounded-full flex-shrink-0"></div>
                    <span className="text-sm font-medium">Next.js 15 + TypeScript Foundation</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-success-50 dark:bg-success-900/10 rounded-lg">
                    <div className="w-3 h-3 bg-success-500 rounded-full flex-shrink-0"></div>
                    <span className="text-sm font-medium">Tailwind CSS Design System</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-success-50 dark:bg-success-900/10 rounded-lg">
                    <div className="w-3 h-3 bg-success-500 rounded-full flex-shrink-0"></div>
                    <span className="text-sm font-medium">MDX Infrastructure & Theme System</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-success-50 dark:bg-success-900/10 rounded-lg">
                    <div className="w-3 h-3 bg-success-500 rounded-full flex-shrink-0"></div>
                    <span className="text-sm font-medium">Responsive Layout Components</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
                  <p className="text-sm font-medium text-primary-700 dark:text-primary-300">
                    🚀 Ready for Phase 2: Core Pages & Content
                  </p>
                </div>
              </CardFooter>
            </Card>

            {/* Case Studies Card with enhanced design */}
            <Card variant="outlined" padding="lg" className="group hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary-500">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                    <svg className="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold tracking-tight text-2xl">Featured Case Studies</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Real-world projects demonstrating technical expertise
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="group/item border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-primary-300 dark:hover:border-primary-600 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-lg text-primary-700 dark:text-primary-400 group-hover/item:text-primary-600 dark:group-hover/item:text-primary-300">
                        Promenade POS Integration
                      </h4>
                      <span className="text-xs bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-400 px-2 py-1 rounded-full font-medium">
                        Enterprise
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      GraphQL APIs, Stripe reader integration, checkout optimization for high-volume retail environment
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <SkillBadge skill="PHP" level="secondary" />
                      <SkillBadge skill="GraphQL" level="secondary" />
                      <SkillBadge skill="Stripe" level="secondary" />
                    </div>
                  </div>
                  
                  <div className="group/item border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-primary-300 dark:hover:border-primary-600 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-lg text-primary-700 dark:text-primary-400 group-hover/item:text-primary-600 dark:group-hover/item:text-primary-300">
                        LexisNexis Risk Platform
                      </h4>
                      <span className="text-xs bg-accent-100 text-accent-700 dark:bg-accent-900/20 dark:text-accent-400 px-2 py-1 rounded-full font-medium">
                        Government
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      Government fraud detection system, Angular frontend, Laravel APIs with secure cloud deployment
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <SkillBadge skill="Angular" level="secondary" />
                      <SkillBadge skill="Laravel" level="secondary" />
                      <SkillBadge skill="GovCloud" level="secondary" />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <CTAButton href="/case-studies/test-mdx" variant="outline" className="w-full group-hover:bg-primary-50 dark:group-hover:bg-primary-900/10 transition-colors">
                  <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  View Detailed Case Studies
                </CTAButton>
              </CardFooter>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}