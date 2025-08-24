import React from 'react'
import type { Metadata } from 'next'
import { CTAButton, DownloadButton } from '@/components/CTAButton'
import { SkillBadge } from '@/components/SkillBadge'

export const metadata: Metadata = {
  metadataBase: new URL('https://steven-gonzalez.com'),
  title: 'Experience - Steven Gonzalez | Senior Full-Stack Engineer',
  description: 'Professional experience timeline of Steven Gonzalez - 10+ years of full-stack development across fintech, e-commerce, and technology companies.',
  keywords: 'Steven Gonzalez Experience, Full-Stack Engineer Career, Angular Developer, React Developer, PHP Developer, Node.js Developer, Python Developer, Web Development',
  authors: [{ name: 'Steven Gonzalez' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://steven-gonzalez.com/experience',
    siteName: 'Steven Gonzalez Portfolio',
    title: 'Professional Experience - Steven Gonzalez',
    description: '10+ years of full-stack development experience with expertise in Angular, React, PHP, Node.js, and Python.',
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

interface TimelineItemProps {
  role: string
  company: string
  dateRange: string
  location: string
  description: string[]
  technologies: string[]
  achievements?: string[]
}

function TimelineItem({ role, company, dateRange, location, description, technologies, achievements }: TimelineItemProps) {
  return (
    <div className="relative group" data-testid="timeline-item">
      {/* Timeline connector line */}
      <div
        className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 to-primary-200 dark:from-primary-700 dark:to-primary-800"
        data-testid="timeline-connector"
        aria-hidden="true"
      />

      {/* Timeline marker */}
      <div
        className="absolute left-4 top-12 w-5 h-5 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full border-4 border-white dark:border-neutral-900 shadow-glow z-10 group-hover:scale-110 transition-transform duration-300"
        data-testid="timeline-marker"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="ml-20 pb-16">
        <div className="card-modern p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle">
          {/* Header */}
          <div className="mb-6">
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-gradient-primary mb-2">
              {role}
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-neutral-600 dark:text-neutral-400 text-base mb-3">
              <span className="font-semibold text-lg">{company}</span>
              <span className="text-sm">{location}</span>
            </div>
            <span className="inline-block text-base font-semibold text-primary-700 dark:text-primary-300 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 px-4 py-2 rounded-2xl shadow-soft border border-primary-200/50 dark:border-primary-800/30">
              {dateRange}
            </span>
          </div>

          {/* Description */}
          <div className="mb-6">
            <ul className="space-y-3 text-neutral-700 dark:text-neutral-300 text-base">
              {description.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="flex-shrink-0 w-2 h-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mt-2.5 mr-4 shadow-glow" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Achievements */}
          {achievements && achievements.length > 0 && (
            <div className="mb-6">
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3 text-base">Key Achievements</h4>
              <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
                {achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 text-success-500 mr-3 text-lg" aria-hidden="true">✓</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          <div className="border-t border-neutral-100 dark:border-neutral-700 pt-6">
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <SkillBadge
                  key={index}
                  skill={tech}
                  level="secondary"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const experienceData: TimelineItemProps[] = [
  {
    role: "Senior Full-Stack Developer",
    company: "NBKC Bank",
    dateRange: "2022 - Present",
    location: "Remote",
    description: [
      "Developed and maintained React-based web applications for digital banking platform serving thousands of customers",
      "Built robust Node.js APIs and microservices to support banking operations and customer management systems",
      "Implemented secure authentication and authorization systems using modern security best practices",
      "Collaborated with cross-functional teams including product managers, designers, and QA engineers"
    ],
    technologies: ["React", "Node.js", "TypeScript", "MongoDB", "Express.js", "AWS", "Docker", "Jest"],
    achievements: [
      "Improved application performance by 40% through code optimization and caching strategies",
      "Successfully delivered 15+ feature releases with zero production incidents",
      "Maintained 99.9% uptime across all managed applications"
    ]
  },
  {
    role: "Full-Stack Developer",
    company: "NamePros",
    dateRange: "2020 - 2022",
    location: "Remote",
    description: [
      "Developed and maintained full-stack web applications using Angular, React, PHP, Node.js, and Python",
      "Built RESTful APIs and integrated third-party services for domain marketplace platform",
      "Implemented responsive user interfaces and optimized user experience across desktop and mobile",
      "Participated in code reviews and contributed to technical documentation and best practices"
    ],
    technologies: ["Angular", "React", "Node.js", "Python", "PostgreSQL", "Express.js", "JavaScript", "HTML5", "CSS3"],
    achievements: [
      "Built 12+ successful web features from concept to production",
      "Improved page load speeds by 50% through optimization techniques",
      "Maintained 98% customer satisfaction rating across all projects"
    ]
  },
  {
    role: "Software Developer",
    company: "Gemaire Distributors",
    dateRange: "2018 - 2020",
    location: "Doral, FL",
    description: [
      "Developed e-commerce web applications and B2B solutions using modern web technologies (PHP, MySQL, jQuery, Bootstrap, Linux)",
      "Built custom integrations and automated workflows to improve business operations",
      "Worked with databases and implemented data management solutions",
      "Collaborated with business stakeholders to translate requirements into technical solutions"
    ],
    technologies: ["JavaScript", "PHP", "MySQL", "HTML5", "CSS3", "jQuery", "Bootstrap", "Linux", "Magento"],
    achievements: [
      "Contributed to 8 successful product launches reaching 5K+ users each",
      "Reduced manual processing time by 60% through automation",
      "Implemented monitoring and backup systems improving reliability"
    ]
  },
  {
    role: "Web Developer",
    company: "Freelance / Various Clients",
    dateRange: "2016 - 2018",
    location: "South Florida",
    description: [
      "Built responsive websites and web applications for diverse client base including maritime, precious metals, and technology companies",
      "Developed custom content management systems and e-commerce solutions",
      "Provided ongoing maintenance and technical support for client websites",
      "Learned and applied modern web development frameworks and emerging technologies"
    ],
    technologies: ["JavaScript", "PHP", "HTML5", "CSS3", "WordPress", "MySQL", "jQuery", "Bootstrap"],
    achievements: [
      "Successfully delivered 30+ client projects on time and within budget",
      "Achieved 100% client retention rate during freelance period",
      "Built long-term relationships with clients leading to ongoing partnerships"
    ]
  }
]

export default function Experience() {
  return (
    <div className="relative min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.04),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(6,182,212,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_75%_75%,rgba(6,182,212,0.04),transparent_50%)]" />

      <main className="relative py-16 px-8">
        <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <section className="text-center mb-20 animate-fade-in-up">
          <h1 className="font-display font-black tracking-tight text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-8 text-gradient-primary">
            Professional Experience
          </h1>
          <div className="h-1.5 w-32 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 mx-auto rounded-full shadow-glow animate-pulse-gentle mb-8" />
          <p className="text-xl md:text-2xl lg:text-3xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-4xl mx-auto font-light">
            Over 8 years of full-stack development experience, from startup environments to enterprise-scale systems.
            Specialized in building reliable, high-performance web applications using modern technologies.
          </p>
        </section>

        {/* Timeline */}
        <section className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="sr-only">Career Timeline</h2>
          <div
            className="space-y-4"
            data-testid="experience-timeline"
            role="list"
            aria-label="Professional experience timeline"
          >
            {experienceData.map((item, index) => (
              <div key={index} role="listitem" className="stagger-animation" style={{ animationDelay: `${0.4 + index * 0.1}s` }}>
                <TimelineItem {...item} />
              </div>
            ))}

            {/* Timeline end marker */}
            <div className="relative">
              <div
                className="absolute left-4 top-0 w-4 h-4 bg-gradient-to-r from-neutral-300 to-neutral-400 dark:from-neutral-600 dark:to-neutral-500 rounded-full border-4 border-white dark:border-neutral-900 shadow-soft"
                aria-hidden="true"
              />
              <div className="ml-16">
                <div className="text-center py-12">
                  <span className="inline-block text-base font-semibold text-neutral-500 dark:text-neutral-400 bg-gradient-to-r from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-700 px-6 py-3 rounded-2xl shadow-soft">
                    Career Journey Continues...
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-24 pt-16 border-t border-neutral-200/50 dark:border-neutral-700/50 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <h2 className="font-display font-bold text-3xl lg:text-4xl mb-6 text-gradient-primary">
            Ready to Work Together?
          </h2>
          <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Interested in working together or learning more about my experience?
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <CTAButton
              href="/contact"
              variant="primary"
              size="lg"
              className="btn-primary-modern px-8 py-4 text-lg font-semibold"
            >
              Get In Touch
            </CTAButton>
            <DownloadButton
              href="/steven-gonzalez-resume.pdf"
              filename="Resume"
              variant="outline"
              size="lg"
              className="btn-secondary-modern px-8 py-4 text-lg font-semibold"
            />
          </div>
        </section>
        </div>
      </main>
    </div>
  )
}