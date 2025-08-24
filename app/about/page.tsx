import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { CTAButton, ContactButton } from '@/components/CTAButton'

export const metadata: Metadata = {
  metadataBase: new URL('https://steven-gonzalez.com'),
  title: 'About Steven Gonzalez | Senior Full-Stack Engineer & Tech Leader',
  description: 'Learn about Steven Gonzalez - a senior full-stack engineer with 18+ years experience in PHP, TypeScript, and team leadership, passionate about building scalable solutions and mentoring developers.',
  keywords: 'Steven Gonzalez About, Senior Full-Stack Engineer, Tech Leader, PHP Expert, TypeScript Developer, Team Leadership, Software Engineering Career',
  authors: [{ name: 'Steven Gonzalez' }],
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: 'https://steven-gonzalez.com/about',
    siteName: 'Steven Gonzalez Portfolio',
    title: 'About Steven Gonzalez - Senior Full-Stack Engineer',
    description: 'Senior full-stack engineer with 18+ years experience, specializing in scalable web applications and team leadership.',
    images: [
      {
        url: '/images/headshot.svg',
        width: 400,
        height: 400,
        alt: 'Steven Gonzalez - Senior Full-Stack Engineer',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: 'index, follow',
}

export default function About() {
  return (
    <div className="relative min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.04),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(6,182,212,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_70%,rgba(6,182,212,0.04),transparent_50%)]" />

      <main className="relative py-16 px-8">
        <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-20 animate-fade-in-up">
          <h1 className="font-display font-black tracking-tight text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-8 text-gradient-primary">
            About Steven Gonzalez
          </h1>
          <div className="h-1.5 w-32 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 mx-auto rounded-full shadow-glow animate-pulse-gentle mb-8" />
          <p className="text-xl md:text-2xl lg:text-3xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl mx-auto font-light">
            Senior Full-Stack Engineer with 18+ years of experience building scalable web applications,
            developing robust APIs, and creating exceptional user experiences across diverse industries.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-20">
          {/* Professional Headshot */}
          <div className="lg:col-span-1 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="sticky top-8">
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 via-accent-500/20 to-primary-500/20 rounded-full blur-3xl scale-125 animate-pulse-gentle" />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-400/10 to-accent-400/10 rounded-full blur-2xl scale-110" />
                  <Image
                    src="/images/headshot.svg"
                    alt="Steven Gonzalez - Senior Full-Stack Engineer and Technology Leader"
                    width={320}
                    height={320}
                    priority
                    className="relative rounded-full mx-auto border-4 border-white/80 dark:border-neutral-800/80 shadow-soft-lg backdrop-blur-sm"
                  />
                </div>

                {/* Quick Stats */}
                <div className="card-modern p-6 shadow-soft hover:shadow-soft-lg transition-all duration-300">
                  <h3 className="font-display font-semibold text-xl mb-6 text-gradient-accent">
                    Professional Highlights
                  </h3>
                  <div className="space-y-4 text-base">
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-primary-50/50 to-primary-100/30 dark:from-primary-900/10 dark:to-primary-800/10 rounded-xl">
                      <span className="text-neutral-700 dark:text-neutral-300 font-medium">Experience</span>
                      <span className="font-bold text-primary-600 dark:text-primary-400">18+ Years</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-success-50/50 to-success-100/30 dark:from-success-900/10 dark:to-success-800/10 rounded-xl">
                      <span className="text-neutral-700 dark:text-neutral-300 font-medium">Projects Delivered</span>
                      <span className="font-bold text-success-600 dark:text-success-400">50+</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-accent-50/50 to-accent-100/30 dark:from-accent-900/10 dark:to-accent-800/10 rounded-xl">
                      <span className="text-neutral-700 dark:text-neutral-300 font-medium">Team Members Led</span>
                      <span className="font-bold text-accent-600 dark:text-accent-400">25+</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-neutral-50/50 to-neutral-100/30 dark:from-neutral-800/10 dark:to-neutral-700/10 rounded-xl">
                      <span className="text-neutral-700 dark:text-neutral-300 font-medium">Primary Focus</span>
                      <span className="font-bold text-neutral-900 dark:text-neutral-100">Full-Stack</span>
                    </div>
                  </div>
                </div>

                {/* Contact Quick Links */}
                <div className="mt-8 flex flex-col gap-4">
                  <CTAButton
                    href="/contact"
                    variant="primary"
                    size="lg"
                    className="btn-primary-modern"
                  >
                    Get In Touch
                  </CTAButton>
                  <ContactButton
                    type="linkedin"
                    value="https://www.linkedin.com/in/steven-gonzalez-3999b78/"
                    variant="outline"
                    size="lg"
                    className="btn-secondary-modern"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-2 space-y-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {/* Professional Summary */}
            <section data-testid="professional-summary" className="space-y-6" role="region" aria-labelledby="professional-summary-heading">
              <h2 id="professional-summary-heading" className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl text-gradient-primary mb-8">
                Professional Summary
              </h2>

              <div className="prose-custom max-w-none space-y-6">
                <p className="text-lg lg:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  I&apos;m a <strong>Senior Full-Stack Engineer</strong> with over 18 years of experience building scalable,
                  high-performance web applications. My expertise spans the entire technology stack, from database design
                  and server-side architecture to modern frontend frameworks and user experience optimization.
                </p>

                <p className="text-lg lg:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  Throughout my career, I&apos;ve specialized in <strong>PHP and TypeScript/GraphQL</strong>, with deep
                  expertise in modern JavaScript frameworks <strong>(React, Angular, VueJS)</strong>, Node.js backend development <strong>(Express.js)</strong>,
                  Python backend development <strong>(Flask, Django)</strong>, and cloud technologies <strong>(AWS, Docker, Kubernetes)</strong>. I&apos;ve
                  successfully delivered projects for enterprises, government agencies, fast-growing startups, e-commerce, and technology companies, consistently focusing
                  on code quality, performance, and user experience.
                </p>

                <p className="text-lg lg:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  As a technical leader, I&apos;ve collaborated with cross-functional teams on challenging projects, contributed to
                  technical architecture decisions, mentored junior developers, and helped establish best practices. I believe in building
                  solutions that not only meet today&apos;s requirements but can evolve and scale with future needs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <div className="card-modern p-8 card-hover-subtle">
                  <h3 className="font-display font-semibold text-xl mb-6 text-gradient-accent">Core Expertise</h3>
                  <ul className="space-y-3 text-neutral-700 dark:text-neutral-300">
                    <li className="flex items-center">
                      <span className="w-3 h-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mr-4 shadow-glow"></span>
                      Full-Stack Web Development
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mr-4 shadow-glow"></span>
                      Database/API Design & GraphQL
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mr-4 shadow-glow"></span>
                      PHP & TypeScript/GraphQL
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mr-4 shadow-glow"></span>
                      React & Frontend Development
                    </li>
                  </ul>
                </div>

                <div className="card-modern p-8 card-hover-subtle">
                  <h3 className="font-display font-semibold text-xl mb-6 text-gradient-accent">Leadership Areas</h3>
                  <ul className="space-y-3 text-neutral-700 dark:text-neutral-300">
                    <li className="flex items-center">
                      <span className="w-3 h-3 bg-gradient-to-r from-success-500 to-success-600 rounded-full mr-4 shadow-glow"></span>
                      Cross-functional Collaboration
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 bg-gradient-to-r from-success-500 to-success-600 rounded-full mr-4 shadow-glow"></span>
                      Code Review & Quality
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 bg-gradient-to-r from-success-500 to-success-600 rounded-full mr-4 shadow-glow"></span>
                      Technical Problem Solving
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 bg-gradient-to-r from-success-500 to-success-600 rounded-full mr-4 shadow-glow"></span>
                      Agile Development
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Personal Background */}
            <section data-testid="personal-background" className="space-y-6" role="region" aria-labelledby="personal-background-heading">
              <h2 id="personal-background-heading" className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl text-gradient-primary mb-8">
                My Journey
              </h2>

              <div className="prose-custom max-w-none space-y-6">
                <p className="text-lg lg:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  My journey began in Boca Raton, Florida, where my passion for technology evolved into a professional
                  career spanning over 18 years. Starting with small companies in South Florida, I quickly discovered
                  that exceptional software isn&apos;t just about elegant code, it&apos;s about deeply understanding business
                  challenges and crafting solutions that deliver measurable impact.
                </p>

                <p className="text-lg lg:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  My career has taken me through fascinating industries: from maritime and precious metals at companies
                  like Maritime Executive and Beyond79, to HVAC distribution at Gemaire (Watsco), government and enterprise
                  solutions at LexisNexis Risk, and modern e-commerce platforms at Promenade Group. In 2016, I founded
                  Sync Development, Inc., my consulting company, which has allowed me to work with banking institutions
                  like NBKC and domain marketplace platforms while maintaining the flexibility to take on diverse challenges.
                </p>

                <p className="text-lg lg:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  Each industry taught me something invaluable: maritime work showed me the importance of reliability under
                  pressure, precious metals taught me about security and precision, HVAC distribution revealed the power
                  of B2B automation, government work emphasized compliance and scalability, and e-commerce highlighted the
                  need for seamless user experiences. What drives me most is architecting complex systems, leading technical
                  initiatives, and mentoring developers. I always approach each challenge with curiosity and a commitment
                  to continuous growth.
                </p>
              </div>

              <div className="bg-gradient-to-r from-primary-50/80 to-accent-50/80 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-8 border border-primary-200/50 dark:border-primary-800/30 shadow-soft">
                <h3 className="font-display font-semibold text-xl mb-6 text-gradient-primary">
                  Current Focus & Values
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-neutral-700 dark:text-neutral-300">
                  <div>
                    <h4 className="font-semibold mb-3 text-lg text-neutral-900 dark:text-neutral-100">Professional Focus</h4>
                    <p className="leading-relaxed">
                      Currently focused on building modern web applications with React and PHP or Node.js, developing
                      Python-based backend services, and implementing scalable solutions for e-commerce, and growing businesses.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-lg text-neutral-900 dark:text-neutral-100">Core Values</h4>
                    <p className="leading-relaxed">
                      I believe in quality over speed, collaboration over competition, and that the best solutions
                      come from truly understanding the problems we&apos;re trying to solve.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Professional Philosophy */}
            <section className="space-y-6" role="region" aria-labelledby="philosophy-heading">
              <h2 id="philosophy-heading" className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl text-gradient-primary mb-8">
                Professional Philosophy
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center p-8 card-modern card-hover-subtle group">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-soft group-hover:shadow-glow transition-all duration-300">
                    <svg className="w-8 h-8 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-4 text-neutral-900 dark:text-neutral-100">Quality First</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Building solutions that are maintainable, scalable, and reliable from day one.
                  </p>
                </div>

                <div className="text-center p-8 card-modern card-hover-subtle group">
                  <div className="w-16 h-16 bg-gradient-to-br from-success-100 to-success-200 dark:from-success-900/20 dark:to-success-800/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-soft group-hover:shadow-glow transition-all duration-300">
                    <svg className="w-8 h-8 text-success-600 dark:text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-4 text-neutral-900 dark:text-neutral-100">Team Growth</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Investing in team development and knowledge sharing for long-term success.
                  </p>
                </div>

                <div className="text-center p-8 card-modern card-hover-subtle group">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/20 dark:to-accent-800/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-soft group-hover:shadow-glow transition-all duration-300">
                    <svg className="w-8 h-8 text-accent-600 dark:text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-4 text-neutral-900 dark:text-neutral-100">Innovation</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Staying current with technology while making thoughtful choices about adoption.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Call to Action */}
        <section className="text-center mt-24 pt-16 border-t border-neutral-200/50 dark:border-neutral-700/50 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <h2 className="font-display font-bold text-3xl lg:text-4xl mb-6 text-gradient-primary">
            Let&apos;s Build Something Great Together
          </h2>
          <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Whether you&apos;re looking for a senior engineer to lead your development team, architect your next system,
            or deliver a critical project, I&apos;d love to hear about your challenges and explore how we can work together.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <CTAButton
              href="/contact"
              variant="primary"
              size="lg"
              className="btn-primary-modern px-8 py-4 text-lg font-semibold"
            >
              Start a Conversation
            </CTAButton>
            <CTAButton
              href="/experience"
              variant="outline"
              size="lg"
              className="btn-secondary-modern px-8 py-4 text-lg font-semibold"
            >
              View My Experience
            </CTAButton>
          </div>
        </section>
        </div>
      </main>
    </div>
  )
}