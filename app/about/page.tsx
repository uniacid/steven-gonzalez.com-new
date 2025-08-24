import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  metadataBase: new URL('https://steven-gonzalez.com'),
  title: 'About Steven Gonzalez | Senior Full-Stack Engineer & Tech Leader',
  description: 'Learn about Steven Gonzalez - a senior full-stack engineer with 10+ years experience in PHP, TypeScript, and team leadership, passionate about building scalable solutions and mentoring developers.',
  keywords: 'Steven Gonzalez About, Senior Full-Stack Engineer, Tech Leader, PHP Expert, TypeScript Developer, Team Leadership, Software Engineering Career',
  authors: [{ name: 'Steven Gonzalez' }],
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: 'https://steven-gonzalez.com/about',
    siteName: 'Steven Gonzalez Portfolio',
    title: 'About Steven Gonzalez - Senior Full-Stack Engineer',
    description: 'Senior full-stack engineer with 10+ years experience, specializing in scalable web applications and team leadership.',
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
    <main className="py-12 px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="font-display font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl mb-6 text-gray-900 dark:text-gray-100">
            About Steven Gonzalez
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Senior Full-Stack Engineer with over 10 years of experience building scalable web applications, 
            leading development teams, and mentoring the next generation of developers.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Professional Headshot */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-primary-500/10 rounded-full blur-3xl scale-110" />
                  <Image
                    src="/images/headshot.svg"
                    alt="Steven Gonzalez - Senior Full-Stack Engineer and Technology Leader"
                    width={300}
                    height={300}
                    priority
                    className="relative rounded-full mx-auto border-4 border-white dark:border-gray-800 shadow-2xl"
                  />
                </div>
                
                {/* Quick Stats */}
                <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                  <h3 className="font-display font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">
                    Professional Highlights
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Experience</span>
                      <span className="font-semibold text-primary-600 dark:text-primary-400">10+ Years</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Projects Delivered</span>
                      <span className="font-semibold text-success-600 dark:text-success-400">50+</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Team Members Led</span>
                      <span className="font-semibold text-accent-600 dark:text-accent-400">25+</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Primary Focus</span>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">Full-Stack</span>
                    </div>
                  </div>
                </div>

                {/* Contact Quick Links */}
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 dark:bg-primary-500 dark:hover:bg-primary-600 h-11 px-6 transform hover:scale-105 transition-transform duration-200"
                  >
                    Get In Touch
                  </a>
                  <a
                    href="https://linkedin.com/in/stevengonzalez"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-primary-500 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 h-11 px-6 transform hover:scale-105 transition-transform duration-200"
                  >
                    <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Professional Summary */}
            <section data-testid="professional-summary" className="space-y-6" role="region" aria-labelledby="professional-summary-heading">
              <h2 id="professional-summary-heading" className="font-display font-semibold text-2xl lg:text-3xl text-gray-900 dark:text-gray-100 mb-6">
                Professional Summary
              </h2>
              
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  I&apos;m a <strong>Senior Full-Stack Engineer</strong> with over 10 years of experience building scalable, 
                  high-performance web applications. My expertise spans the entire technology stack, from database design 
                  and server-side architecture to modern frontend frameworks and user experience optimization.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  Throughout my career, I&apos;ve specialized in <strong>PHP and TypeScript development</strong>, with deep 
                  expertise in Laravel, React, and GraphQL. I&apos;ve successfully delivered complex projects for enterprises, 
                  government agencies, and fast-growing startups, consistently focusing on code quality, performance, 
                  and maintainability.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  As a technical leader, I&apos;ve guided development teams through challenging projects, established coding 
                  standards, and mentored junior developers to help them grow in their careers. I believe in building 
                  solutions that not only meet today&apos;s requirements but can evolve and scale with future needs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-3 text-gray-900 dark:text-gray-100">Core Expertise</h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      Full-Stack Web Development
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      PHP & Laravel Architecture
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      TypeScript & React Development
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      API Design & GraphQL
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-3 text-gray-900 dark:text-gray-100">Leadership Areas</h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-success-500 rounded-full mr-3"></span>
                      Technical Team Leadership
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-success-500 rounded-full mr-3"></span>
                      Developer Mentoring
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-success-500 rounded-full mr-3"></span>
                      Architecture Planning
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-success-500 rounded-full mr-3"></span>
                      Process Optimization
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Personal Background */}
            <section data-testid="personal-background" className="space-y-6" role="region" aria-labelledby="personal-background-heading">
              <h2 id="personal-background-heading" className="font-display font-semibold text-2xl lg:text-3xl text-gray-900 dark:text-gray-100 mb-6">
                My Journey
              </h2>
              
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  My passion for technology began early, but my professional journey started in earnest when I landed 
                  my first development role at a digital agency in Phoenix. Working with small to medium businesses, 
                  I quickly learned that great software isn&apos;t just about clean code—it&apos;s about understanding business 
                  needs and delivering solutions that drive real value.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  Moving from agency work to startups and eventually enterprise environments, I&apos;ve had the privilege 
                  of working across diverse industries—from e-commerce and retail to government and healthcare. Each 
                  environment taught me something new about scalability, security, and the importance of building 
                  systems that can adapt to changing requirements.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  What drives me most is the opportunity to solve complex problems while helping others grow. Whether 
                  I&apos;m architecting a new system, debugging a critical issue, or mentoring a junior developer, I approach 
                  each challenge with curiosity and a commitment to continuous learning.
                </p>
              </div>

              <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-xl p-6 border border-primary-200 dark:border-primary-800">
                <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">
                  Current Focus & Values
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700 dark:text-gray-300">
                  <div>
                    <h4 className="font-medium mb-2 text-gray-900 dark:text-gray-100">Professional Focus</h4>
                    <p className="text-sm leading-relaxed">
                      Currently working on high-performance POS and checkout systems, focusing on reliability, 
                      scalability, and user experience in mission-critical applications.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-gray-900 dark:text-gray-100">Core Values</h4>
                    <p className="text-sm leading-relaxed">
                      I believe in quality over speed, collaboration over competition, and that the best solutions 
                      come from truly understanding the problems we&apos;re trying to solve.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Professional Philosophy */}
            <section className="space-y-6" role="region" aria-labelledby="philosophy-heading">
              <h2 id="philosophy-heading" className="font-display font-semibold text-2xl lg:text-3xl text-gray-900 dark:text-gray-100 mb-6">
                Professional Philosophy
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">Quality First</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Building solutions that are maintainable, scalable, and reliable from day one.
                  </p>
                </div>
                
                <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-success-100 dark:bg-success-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-success-600 dark:text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">Team Growth</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Investing in team development and knowledge sharing for long-term success.
                  </p>
                </div>
                
                <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-accent-600 dark:text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">Innovation</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Staying current with technology while making thoughtful choices about adoption.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Call to Action */}
        <section className="text-center mt-16 pt-12 border-t border-gray-200 dark:border-gray-700">
          <h2 className="font-display font-semibold text-2xl mb-4 text-gray-900 dark:text-gray-100">
            Let&apos;s Build Something Great Together
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Whether you&apos;re looking for a senior engineer to lead your development team, architect your next system, 
            or deliver a critical project, I&apos;d love to hear about your challenges and explore how we can work together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 dark:bg-primary-500 dark:hover:bg-primary-600 h-12 px-6 text-lg transform hover:scale-105 transition-transform duration-200"
            >
              Start a Conversation
            </a>
            <a
              href="/experience"
              className="inline-flex items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-primary-500 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 h-12 px-6 text-lg transform hover:scale-105 transition-transform duration-200"
            >
              View My Experience
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}