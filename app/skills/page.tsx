'use client'

import React, { useState } from 'react'
import { SkillBadge } from '@/components/SkillBadge'
import { CTAButton } from '@/components/CTAButton'

interface Skill {
  name: string
  level: 'expert' | 'advanced' | 'intermediate' | 'familiar'
  years: number
  description?: string
}

interface SkillCategory {
  name: string
  icon: string
  description: string
  skills: Skill[]
}

interface ProficiencyIndicatorProps {
  level: 'expert' | 'advanced' | 'intermediate' | 'familiar'
  years: number
}

function ProficiencyIndicator({ level, years }: ProficiencyIndicatorProps) {
  const levelConfig = {
    expert: { bars: 5, color: 'bg-gradient-to-r from-primary-500 to-primary-600', label: 'Expert' },
    advanced: { bars: 4, color: 'bg-gradient-to-r from-success-500 to-success-600', label: 'Advanced' },
    intermediate: { bars: 3, color: 'bg-gradient-to-r from-accent-500 to-accent-600', label: 'Intermediate' },
    familiar: { bars: 2, color: 'bg-gradient-to-r from-neutral-400 to-neutral-500', label: 'Familiar' }
  }

  const config = levelConfig[level]

  return (
    <div className="flex flex-col items-center" data-testid="proficiency-indicator">
      <div className="flex gap-1.5 mb-2">
        {[1, 2, 3, 4, 5].map((bar) => (
          <div
            key={bar}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              bar <= config.bars
                ? `${config.color} shadow-glow`
                : 'bg-neutral-200 dark:bg-neutral-700'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-sm text-neutral-600 dark:text-neutral-400 font-semibold">
        {config.label}
      </span>
      {years > 0 && (
        <span className="text-xs text-neutral-500 dark:text-neutral-500 mt-1 font-medium">
          {years}+ years
        </span>
      )}
    </div>
  )
}

interface SkillCardProps {
  skill: Skill
}

function SkillCard({ skill }: SkillCardProps) {
  const testId = skill.level === 'expert' ? 'expert-skill' :
                skill.level === 'advanced' ? 'advanced-skill' : 'skill-item'

  return (
    <div
      className="card-modern p-6 shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle group hover:border-primary-300 dark:hover:border-primary-600"
      data-testid={testId}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h4 className="font-display font-semibold text-xl text-neutral-900 dark:text-neutral-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {skill.name}
          </h4>
          {skill.description && (
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {skill.description}
            </p>
          )}
        </div>
        <ProficiencyIndicator level={skill.level} years={skill.years} />
      </div>
      <div className="mt-4">
        <SkillBadge
          skill={skill.name}
          level={skill.level === 'expert' || skill.level === 'advanced' ? 'primary' : 'secondary'}
          data-testid="skill-badge"
        />
      </div>
    </div>
  )
}

const skillsData: SkillCategory[] = [
  {
    name: 'Frontend Development',
    icon: '🎨',
    description: 'Modern client-side technologies and user interface frameworks',
    skills: [
      {
        name: 'React',
        level: 'expert',
        years: 6,
        description: 'Hooks, Context API, performance optimization, and component architecture'
      },
      {
        name: 'Angular',
        level: 'expert',
        years: 6,
        description: 'Components, Directives, Pipes, and Dependency Injection'
      },
      {
        name: 'JavaScript (ES6+)',
        level: 'expert',
        years: 8,
        description: 'Modern JavaScript features, async programming, and DOM manipulation'
      },
      {
        name: 'TypeScript',
        level: 'advanced',
        years: 5,
        description: 'Type safety, interfaces, generics, and strict configuration'
      },
      {
        name: 'Vue.js',
        level: 'advanced',
        years: 4,
        description: 'Composition API, Vuex, Vue Router, and component architecture'
      },
      {
        name: 'Next.js',
        level: 'intermediate',
        years: 3,
        description: 'SSR, SSG, API routes, and performance optimization'
      }
    ]
  },
  {
    name: 'Backend Development',
    icon: '🔧',
    description: 'Server-side technologies and frameworks for robust application architecture',
    skills: [
      {
        name: 'Node.js',
        level: 'expert',
        years: 6,
        description: 'Express.js, async/await patterns, RESTful APIs, and microservices'
      },
      {
        name: 'Python',
        level: 'advanced',
        years: 8,
        description: 'Flask, Django, data processing, and automation scripts'
      },
      {
        name: 'Express.js',
        level: 'advanced',
        years: 6,
        description: 'RESTful APIs, middleware, authentication, and server-side logic'
      },
      {
        name: 'PHP',
        level: 'expert',
        years: 15,
        description: 'Object-oriented programming, MVC patterns, and web development using Laravel, Symfony and Magento'
      },
      {
        name: 'RESTful APIs',
        level: 'expert',
        years: 15,
        description: 'API design, versioning, authentication, rate limiting, and documentation'
      }
    ]
  },
  {
    name: 'Database Technologies',
    icon: '🗄️',
    description: 'Data storage, modeling, and optimization across various database systems',
    skills: [
      {
        name: 'MongoDB',
        level: 'advanced',
        years: 6,
        description: 'Document modeling, aggregation pipelines, indexing, and performance tuning'
      },
      {
        name: 'PostgreSQL',
        level: 'advanced',
        years: 10,
        description: 'Advanced queries, JSON operations, and performance optimization'
      },
      {
        name: 'Redis',
        level: 'advanced',
        years: 6,
        description: 'Caching strategies, session management, and pub/sub patterns'
      },
      {
        name: 'MySQL',
        level: 'expert',
        years: 15,
        description: 'Query optimization, stored procedures, and database design'
      },
      {
        name: 'Database Design',
        level: 'expert',
        years: 15,
        description: 'Schema design, relationships, migration strategies, and optimization'
      }
    ]
  },
  {
    name: 'DevOps & Cloud',
    icon: '☁️',
    description: 'Infrastructure, deployment, and cloud technologies for scalable applications',
    skills: [
      {
        name: 'AWS',
        level: 'advanced',
        years: 15,
        description: 'EC2, S3, Lambda, CloudFormation, and serverless architecture'
      },
      {
        name: 'Azure',
        level: 'advanced',
        years: 5,
        description: 'Azure Functions, Azure Storage, and Azure DevOps'
      },
      {
        name: 'Docker',
        level: 'advanced',
        years: 10,
        description: 'Containerization, Docker Compose, multi-stage builds, and optimization'
      },
      {
        name: 'Linux/Unix',
        level: 'advanced',
        years: 15,
        description: 'Command line, shell scripting, system administration, and server management'
      },
      {
        name: 'CI/CD',
        level: 'intermediate',
        years: 3,
        description: 'GitHub Actions, automated testing, and deployment pipelines'
      },
      {
        name: 'Nginx',
        level: 'expert',
        years: 15,
        description: 'Web server configuration, reverse proxy setup, and load balancing'
      },
      {
        name: 'Apache',
        level: 'expert',
        years: 15,
        description: 'Web server configuration, reverse proxy setup, and load balancing'
      },
      {
        name: 'IIS',
        level: 'expert',
        years: 15,
        description: 'Web server configuration, reverse proxy setup, and load balancing'
      }
    ]
  },
  {
    name: 'Testing & Quality',
    icon: '🧪',
    description: 'Testing frameworks, quality assurance, and code reliability practices',
    skills: [
      {
        name: 'PHPUnit',
        level: 'expert',
        years: 15,
        description: 'PHP testing framework, fixtures, and test automation'
      },
      {
        name: 'Jest',
        level: 'advanced',
        years: 5,
        description: 'JavaScript testing, unit tests, integration tests, and mocking'
      },
      {
        name: 'React Testing Library',
        level: 'advanced',
        years: 4,
        description: 'Component testing, user interaction testing, and accessibility testing'
      },
      {
        name: 'Cypress',
        level: 'intermediate',
        years: 4,
        description: 'End-to-end testing, visual testing, and API testing'
      },
      {
        name: 'Playwright',
        level: 'intermediate',
        years: 4,
        description: 'End-to-end testing, visual testing, and API testing'
      },
      {
        name: 'PyTest',
        level: 'intermediate',
        years: 2,
        description: 'Python testing framework, fixtures, and test automation'
      },
      {
        name: 'Code Quality',
        level: 'expert',
        years: 15,
        description: 'ESLint, Prettier, code reviews, and maintaining coding standards'
      }
    ]
  },
  {
    name: 'Tools & Workflow',
    icon: '⚡',
    description: 'Development tools, version control, and productivity enhancement',
    skills: [
      {
        name: 'Git',
        level: 'expert',
        years: 8,
        description: 'Advanced Git workflows, branching strategies, and conflict resolution'
      },
      {
        name: 'VS Code',
        level: 'expert',
        years: 6,
        description: 'Extensions, debugging, snippets, and workspace optimization'
      },
      {
        name: 'Webpack/Vite',
        level: 'advanced',
        years: 4,
        description: 'Build optimization, code splitting, and development workflow'
      },
      {
        name: 'Postman',
        level: 'advanced',
        years: 5,
        description: 'API testing, documentation, and collection management'
      },
      {
        name: 'Figma',
        level: 'intermediate',
        years: 3,
        description: 'Design collaboration, prototyping, and design system implementation'
      }
    ]
  },
  {
    name: 'Additional Skills',
    icon: '🚀',
    description: 'Complementary technologies and methodologies',
    skills: [
      {
        name: 'Agile/Scrum',
        level: 'advanced',
        years: 8,
        description: 'Sprint planning, daily standups, retrospectives, and iterative development'
      },
      {
        name: 'GraphQL',
        level: 'expert',
        years: 6,
        description: 'Schema design, resolvers, and API optimization'
      },
      {
        name: 'Tailwind CSS',
        level: 'intermediate',
        years: 3,
        description: 'Utility-first CSS, responsive design, and component styling'
      },
      {
        name: 'Responsive Design',
        level: 'advanced',
        years: 10,
        description: 'Mobile-first design, CSS Grid, Flexbox, and cross-browser compatibility'
      },
      {
        name: 'Performance Optimization',
        level: 'advanced',
        years: 5,
        description: 'Code splitting, lazy loading, caching strategies, and Core Web Vitals'
      }
    ]
  }
]

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const categoryFilters = [
    { key: 'all', label: 'All Skills', count: skillsData.reduce((acc, cat) => acc + cat.skills.length, 0) },
    ...skillsData.map(category => ({
      key: category.name.toLowerCase().replace(/\s+/g, '-'),
      label: category.name,
      count: category.skills.length
    }))
  ]

  const filteredCategories = activeFilter === 'all'
    ? skillsData
    : skillsData.filter(cat => cat.name.toLowerCase().replace(/\s+/g, '-') === activeFilter)

  return (
    <div className="relative min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.04),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(6,182,212,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_60%,rgba(6,182,212,0.04),transparent_50%)]" />

      <main className="relative py-16 px-8">
        <div className="max-w-8xl mx-auto">
        {/* Page Header */}
        <section className="text-center mb-20 animate-fade-in-up">
          <h1 className="font-display font-black tracking-tight text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-8 text-gradient-primary">
            Technical Skills & Expertise
          </h1>
          <div className="h-1.5 w-32 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 mx-auto rounded-full shadow-glow animate-pulse-gentle mb-8" />
          <p className="text-xl md:text-2xl lg:text-3xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-5xl mx-auto mb-12 font-light">
            A comprehensive overview of my technical competencies in modern web development,
            ranging from expert-level proficiency in React and Node.js to emerging technologies I continue to explore.
          </p>

          {/* Skills Summary Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-base text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full shadow-glow animate-pulse-gentle" />
              <span className="font-medium">10+ Years Experience</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-gradient-to-r from-success-500 to-success-600 rounded-full shadow-glow animate-pulse-gentle" style={{ animationDelay: '0.5s' }} />
              <span className="font-medium">25+ Technologies</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full shadow-glow animate-pulse-gentle" style={{ animationDelay: '1s' }} />
              <span className="font-medium">6 Core Areas</span>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categoryFilters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-3 rounded-2xl text-base font-semibold transition-all duration-300 transform hover:scale-105 ${
                  activeFilter === filter.key
                    ? 'bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white shadow-glow'
                    : 'bg-gradient-to-r from-neutral-100 via-white to-neutral-100 text-neutral-700 hover:from-neutral-200 hover:via-neutral-100 hover:to-neutral-200 dark:from-neutral-800 dark:via-neutral-700 dark:to-neutral-800 dark:text-neutral-300 dark:hover:from-neutral-700 dark:hover:via-neutral-600 dark:hover:to-neutral-700 shadow-soft hover:shadow-soft-lg'
                }`}
                aria-label={`Filter skills by ${filter.label}`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </section>

        {/* Skills Grid */}
        <section data-testid="skills-grid" className="grid gap-16 lg:gap-20">
          {filteredCategories.map((category) => (
            <div key={category.name} data-testid="skill-category" className="mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {/* Category Header */}
              <div className="text-center mb-12">
                <div
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/20 dark:to-primary-800/20 rounded-3xl mb-6 shadow-soft"
                  data-testid="category-icon"
                >
                  <span className="text-4xl" role="img" aria-hidden="true">
                    {category.icon}
                  </span>
                </div>
                <h2 className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl mb-4 text-gradient-primary">
                  {category.name}
                </h2>
                <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
                  {category.description}
                </p>
                <div className="h-0.5 w-16 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full shadow-glow" />
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Proficiency Legend */}
        <section className="mt-24 pt-16 border-t border-neutral-200/50 dark:border-neutral-700/50 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-2xl lg:text-3xl mb-6 text-gradient-primary">
              Proficiency Levels
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { level: 'expert' as const, description: 'Deep expertise with ability to architect solutions and mentor others' },
              { level: 'advanced' as const, description: 'Strong proficiency with experience in complex projects' },
              { level: 'intermediate' as const, description: 'Solid understanding with practical application experience' },
              { level: 'familiar' as const, description: 'Basic knowledge with some hands-on experience' }
            ].map(({ level, description }) => (
              <div key={level} className="text-center p-6 card-modern card-hover-subtle">
                <ProficiencyIndicator level={level} years={0} />
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-4 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-24 pt-16 border-t border-neutral-200/50 dark:border-neutral-700/50 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <h2 className="font-display font-bold text-3xl lg:text-4xl mb-6 text-gradient-primary">
            Let&apos;s Discuss Your Project
          </h2>
          <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Looking for someone with these technical skills for your next project?
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <CTAButton
              href="/contact"
              variant="primary"
              size="lg"
              className="btn-primary-modern px-8 py-4 text-lg font-semibold"
            >
              Discuss Your Project
            </CTAButton>
            <CTAButton
              href="/experience"
              variant="outline"
              size="lg"
              className="btn-secondary-modern px-8 py-4 text-lg font-semibold"
            >
              View Experience
            </CTAButton>
          </div>
        </section>
        </div>
      </main>
    </div>
  )
}