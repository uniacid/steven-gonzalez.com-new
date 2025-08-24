import React from 'react'
import type { Metadata } from 'next'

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
    <div className="relative" data-testid="timeline-item">
      {/* Timeline connector line */}
      <div 
        className="absolute left-6 top-12 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800" 
        data-testid="timeline-connector"
        aria-hidden="true"
      />
      
      {/* Timeline marker */}
      <div 
        className="absolute left-4 top-8 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg z-10" 
        data-testid="timeline-marker"
        aria-hidden="true"
      />
      
      {/* Content */}
      <div className="ml-16 pb-12">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
          {/* Header */}
          <div className="mb-4">
            <h3 className="font-display font-semibold text-xl text-gray-900 dark:text-gray-100 mb-1">
              {role}
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-gray-600 dark:text-gray-400 text-sm">
              <span className="font-medium">{company}</span>
              <span className="text-xs sm:text-sm">{location}</span>
            </div>
            <span className="inline-block mt-2 text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 px-3 py-1 rounded-full">
              {dateRange}
            </span>
          </div>
          
          {/* Description */}
          <div className="mb-4">
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              {description.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Achievements */}
          {achievements && achievements.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2 text-sm">Key Achievements</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                {achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 text-success-500 mr-2" aria-hidden="true">✓</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {/* Technologies */}
          <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span 
                  key={index}
                  className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                >
                  {tech}
                </span>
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
    <main className="py-12 px-8">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <section className="text-center mb-16">
          <h1 className="font-display font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl mb-6 text-gray-900 dark:text-gray-100">
            Professional Experience
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Over 10 years of full-stack development experience, from startup environments to enterprise-scale systems. 
            Specialized in building reliable, high-performance web applications while leading teams and mentoring developers.
          </p>
        </section>

        {/* Timeline */}
        <section className="relative">
          <h2 className="sr-only">Career Timeline</h2>
          <div 
            className="space-y-0 md:space-y-2 lg:space-y-1" 
            data-testid="experience-timeline"
            role="list"
            aria-label="Professional experience timeline"
          >
            {experienceData.map((item, index) => (
              <div key={index} role="listitem">
                <TimelineItem {...item} />
              </div>
            ))}
            
            {/* Timeline end marker */}
            <div className="relative">
              <div 
                className="absolute left-4 top-0 w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full border-4 border-white dark:border-gray-900 shadow-lg" 
                aria-hidden="true"
              />
              <div className="ml-16">
                <div className="text-center py-8">
                  <span className="inline-block text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full">
                    Career Journey Continues...
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Interested in working together or learning more about my experience?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 dark:bg-primary-500 dark:hover:bg-primary-600 h-12 px-6 text-lg transform hover:scale-105 transition-transform duration-200"
            >
              Get In Touch
            </a>
            <a
              href="/steven-gonzalez-resume.pdf"
              target="_blank"
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-primary-500 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 h-12 px-6 text-lg transform hover:scale-105 transition-transform duration-200"
            >
              <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}