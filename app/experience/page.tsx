import React from 'react'
import type { Metadata } from 'next'
import { CTAButton, DownloadButton } from '@/components/CTAButton'
import { SkillBadge } from '@/components/SkillBadge'

export const metadata: Metadata = {
  metadataBase: new URL('https://steven-gonzalez.com'),
  title: 'Experience - Steven Gonzalez | Senior Full-Stack Engineer',
  description: 'Professional experience timeline of Steven Gonzalez - 10+ years of full-stack development, team leadership, and technical architecture across enterprise and startup environments.',
  keywords: 'Steven Gonzalez Experience, Full-Stack Engineer Career, PHP Developer, TypeScript Developer, Team Leadership, Technical Architecture',
  authors: [{ name: 'Steven Gonzalez' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://steven-gonzalez.com/experience',
    siteName: 'Steven Gonzalez Portfolio',
    title: 'Professional Experience - Steven Gonzalez',
    description: '10+ years of full-stack development experience with team leadership and technical architecture expertise.',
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
    role: "Senior Full-Stack Engineer",
    company: "Freelance / Consultant", 
    dateRange: "2022 - Present",
    location: "Remote",
    description: [
      "Architected and developed high-performance POS and checkout systems for retail clients using PHP, TypeScript, and GraphQL",
      "Led technical implementations for complex government fraud detection platforms with Angular and Laravel",
      "Mentored development teams and established best practices for code quality, testing, and deployment processes",
      "Collaborated with product managers and stakeholders to translate business requirements into scalable technical solutions"
    ],
    technologies: ["PHP", "TypeScript", "GraphQL", "Laravel", "Angular", "React", "MySQL", "AWS", "Docker"],
    achievements: [
      "Delivered 15+ successful projects across various industries",
      "Improved system performance by 40% through optimization and refactoring",
      "Maintained 99.9% uptime across all managed applications"
    ]
  },
  {
    role: "Lead Software Engineer",
    company: "TechCorp Solutions",
    dateRange: "2019 - 2022", 
    location: "San Francisco, CA",
    description: [
      "Led a team of 6 engineers in developing enterprise-scale web applications serving 100K+ users",
      "Architected microservices infrastructure using PHP, Node.js, and containerization technologies",
      "Implemented comprehensive testing strategies reducing production bugs by 60%",
      "Coordinated with DevOps teams to establish CI/CD pipelines and automated deployment processes"
    ],
    technologies: ["PHP", "Node.js", "TypeScript", "React", "PostgreSQL", "Redis", "Kubernetes", "Jenkins"],
    achievements: [
      "Successfully migrated monolithic application to microservices architecture",
      "Reduced deployment time from 2 hours to 15 minutes through automation",
      "Achieved 95+ Lighthouse performance scores across all applications"
    ]
  },
  {
    role: "Full-Stack Developer", 
    company: "InnovateLabs",
    dateRange: "2017 - 2019",
    location: "Austin, TX",
    description: [
      "Developed and maintained multiple client-facing applications using PHP, Laravel, and Vue.js",
      "Collaborated with UX/UI designers to implement responsive, accessible web interfaces",
      "Integrated third-party APIs and payment processing systems for e-commerce platforms",
      "Participated in code reviews and contributed to technical documentation and knowledge sharing"
    ],
    technologies: ["PHP", "Laravel", "Vue.js", "MySQL", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    achievements: [
      "Built 8 successful web applications from concept to production",
      "Improved page load speeds by 50% through optimization techniques",
      "Maintained 98% customer satisfaction rating across all projects"
    ]
  },
  {
    role: "Software Developer",
    company: "StartupVentures", 
    dateRange: "2015 - 2017",
    location: "Denver, CO",
    description: [
      "Developed dynamic web applications using PHP, JavaScript, and MySQL in fast-paced startup environment", 
      "Worked closely with founders and product team to rapidly prototype and iterate on new features",
      "Maintained and enhanced existing codebase while implementing new functionality",
      "Participated in daily standups, sprint planning, and retrospectives following Agile methodologies"
    ],
    technologies: ["PHP", "JavaScript", "jQuery", "MySQL", "CodeIgniter", "Apache", "Linux"],
    achievements: [
      "Contributed to 3 successful product launches reaching 10K+ users each",
      "Reduced technical debt by 30% through systematic refactoring",
      "Implemented automated backup and monitoring systems"
    ]
  },
  {
    role: "Junior Web Developer",
    company: "Digital Agency Pro",
    dateRange: "2014 - 2015", 
    location: "Phoenix, AZ",
    description: [
      "Built responsive websites and web applications for small to medium-sized business clients",
      "Collaborated with design team to convert mockups into pixel-perfect, functional websites", 
      "Provided ongoing maintenance and support for client websites and applications",
      "Learned and applied modern web development best practices and emerging technologies"
    ],
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "WordPress", "MySQL", "jQuery"],
    achievements: [
      "Successfully delivered 25+ client projects on time and within budget",
      "Achieved 100% client retention rate during tenure",
      "Earned recognition for exceptional code quality and attention to detail"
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
            Over 10 years of full-stack development experience, from startup environments to enterprise-scale systems. 
            Specialized in building reliable, high-performance web applications while leading teams and mentoring developers.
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