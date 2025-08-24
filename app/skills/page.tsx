'use client'

import React, { useState } from 'react'
import { SkillBadge } from '@/components/SkillBadge'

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
    expert: { bars: 5, color: 'bg-primary-500', label: 'Expert' },
    advanced: { bars: 4, color: 'bg-success-500', label: 'Advanced' },
    intermediate: { bars: 3, color: 'bg-accent-500', label: 'Intermediate' },
    familiar: { bars: 2, color: 'bg-gray-400', label: 'Familiar' }
  }

  const config = levelConfig[level]

  return (
    <div className="flex flex-col items-center" data-testid="proficiency-indicator">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4, 5].map((bar) => (
          <div
            key={bar}
            className={`w-2 h-2 rounded-full ${
              bar <= config.bars 
                ? config.color 
                : 'bg-gray-200 dark:bg-gray-700'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
        {config.label}
      </span>
      {years > 0 && (
        <span className="text-xs text-gray-500 dark:text-gray-500 mt-1">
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
      className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all duration-200 hover:border-primary-300 dark:hover:border-primary-600"
      data-testid={testId}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-1">
            {skill.name}
          </h4>
          {skill.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {skill.description}
            </p>
          )}
        </div>
        <ProficiencyIndicator level={skill.level} years={skill.years} />
      </div>
      <div className="mt-3">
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
    name: 'Backend Development',
    icon: '🔧',
    description: 'Server-side technologies and frameworks for robust application architecture',
    skills: [
      {
        name: 'PHP',
        level: 'expert',
        years: 10,
        description: 'Advanced object-oriented programming, design patterns, and modern PHP 8+ features'
      },
      {
        name: 'Laravel',
        level: 'expert', 
        years: 8,
        description: 'Eloquent ORM, Artisan commands, queue management, and API development'
      },
      {
        name: 'Node.js',
        level: 'advanced',
        years: 6,
        description: 'Express.js, async/await patterns, microservices architecture'
      },
      {
        name: 'GraphQL',
        level: 'advanced',
        years: 4,
        description: 'Schema design, resolvers, Apollo Server, and performance optimization'
      },
      {
        name: 'RESTful APIs',
        level: 'expert',
        years: 10,
        description: 'API design, versioning, authentication, rate limiting, and documentation'
      }
    ]
  },
  {
    name: 'Frontend Development',
    icon: '🎨',
    description: 'Modern client-side technologies and user interface frameworks',
    skills: [
      {
        name: 'TypeScript',
        level: 'expert',
        years: 7,
        description: 'Advanced types, generics, decorators, and strict configuration'
      },
      {
        name: 'React',
        level: 'expert',
        years: 8,
        description: 'Hooks, Context API, performance optimization, and testing'
      },
      {
        name: 'Next.js',
        level: 'advanced',
        years: 5,
        description: 'SSR, SSG, API routes, middleware, and performance optimization'
      },
      {
        name: 'Vue.js',
        level: 'advanced',
        years: 6,
        description: 'Composition API, Vuex, Vue Router, and component architecture'
      },
      {
        name: 'Angular',
        level: 'intermediate',
        years: 4,
        description: 'Component architecture, services, RxJS, and Angular CLI'
      },
      {
        name: 'JavaScript (ES6+)',
        level: 'expert',
        years: 10,
        description: 'Modern JavaScript features, async programming, and DOM manipulation'
      }
    ]
  },
  {
    name: 'Database Technologies',
    icon: '🗄️',
    description: 'Data storage, modeling, and optimization across various database systems',
    skills: [
      {
        name: 'MySQL',
        level: 'expert',
        years: 10,
        description: 'Query optimization, indexing, stored procedures, and replication'
      },
      {
        name: 'PostgreSQL',
        level: 'advanced',
        years: 6,
        description: 'Advanced queries, JSON operations, and performance tuning'
      },
      {
        name: 'Redis',
        level: 'advanced',
        years: 5,
        description: 'Caching strategies, pub/sub patterns, and session management'
      },
      {
        name: 'MongoDB',
        level: 'intermediate',
        years: 3,
        description: 'Document modeling, aggregation pipelines, and indexing'
      },
      {
        name: 'Database Design',
        level: 'expert',
        years: 10,
        description: 'Normalization, relationships, migration strategies, and optimization'
      }
    ]
  },
  {
    name: 'DevOps & Cloud',
    icon: '☁️',
    description: 'Infrastructure, deployment, and cloud technologies for scalable applications',
    skills: [
      {
        name: 'Docker',
        level: 'advanced',
        years: 6,
        description: 'Containerization, Docker Compose, multi-stage builds, and optimization'
      },
      {
        name: 'AWS',
        level: 'advanced',
        years: 5,
        description: 'EC2, S3, RDS, Lambda, CloudFormation, and auto-scaling'
      },
      {
        name: 'Linux/Unix',
        level: 'advanced',
        years: 10,
        description: 'Command line, shell scripting, system administration, and server management'
      },
      {
        name: 'Nginx',
        level: 'advanced',
        years: 8,
        description: 'Web server configuration, load balancing, and reverse proxy setup'
      },
      {
        name: 'CI/CD',
        level: 'advanced',
        years: 6,
        description: 'Jenkins, GitHub Actions, automated testing, and deployment pipelines'
      },
      {
        name: 'Kubernetes',
        level: 'intermediate',
        years: 2,
        description: 'Container orchestration, deployments, services, and basic cluster management'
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
        years: 8,
        description: 'Unit testing, mocking, test-driven development, and coverage analysis'
      },
      {
        name: 'Jest',
        level: 'advanced',
        years: 6,
        description: 'JavaScript testing, snapshot testing, and React Testing Library'
      },
      {
        name: 'Cypress',
        level: 'intermediate',
        years: 3,
        description: 'End-to-end testing, visual testing, and API testing'
      },
      {
        name: 'Code Quality',
        level: 'expert',
        years: 10,
        description: 'ESLint, PHPStan, code reviews, and maintaining coding standards'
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
        years: 10,
        description: 'Advanced Git workflows, branching strategies, and conflict resolution'
      },
      {
        name: 'VS Code',
        level: 'expert',
        years: 8,
        description: 'Extensions, debugging, snippets, and workspace optimization'
      },
      {
        name: 'Webpack/Vite',
        level: 'advanced',
        years: 5,
        description: 'Build optimization, code splitting, and development workflow'
      },
      {
        name: 'Postman/API Testing',
        level: 'advanced',
        years: 7,
        description: 'API documentation, automated testing, and collection management'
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
    <main className="py-12 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <section className="text-center mb-16">
          <h1 className="font-display font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl mb-6 text-gray-900 dark:text-gray-100">
            Technical Skills & Expertise
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-4xl mx-auto mb-8">
            A comprehensive overview of my technical competencies across full-stack development, 
            ranging from expert-level proficiency in core technologies to emerging skills I continue to develop.
          </p>
          
          {/* Skills Summary Stats */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary-500 rounded-full" />
              <span>10+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-success-500 rounded-full" />
              <span>30+ Technologies</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-accent-500 rounded-full" />
              <span>6 Core Areas</span>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="mb-12">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categoryFilters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === filter.key
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
                aria-label={`Filter skills by ${filter.label}`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </section>

        {/* Skills Grid */}
        <section data-testid="skills-grid" className="grid gap-12 lg:gap-16">
          {filteredCategories.map((category) => (
            <div key={category.name} data-testid="skill-category" className="mb-8">
              {/* Category Header */}
              <div className="text-center mb-8">
                <div 
                  className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-2xl mb-4"
                  data-testid="category-icon"
                >
                  <span className="text-3xl" role="img" aria-hidden="true">
                    {category.icon}
                  </span>
                </div>
                <h2 className="font-display font-semibold text-2xl lg:text-3xl mb-3 text-gray-900 dark:text-gray-100">
                  {category.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                  {category.description}
                </p>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Proficiency Legend */}
        <section className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center mb-8">
            <h2 className="font-display font-semibold text-xl mb-4 text-gray-900 dark:text-gray-100">
              Proficiency Levels
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { level: 'expert' as const, description: 'Deep expertise with ability to architect solutions and mentor others' },
              { level: 'advanced' as const, description: 'Strong proficiency with experience in complex projects' },
              { level: 'intermediate' as const, description: 'Solid understanding with practical application experience' },
              { level: 'familiar' as const, description: 'Basic knowledge with some hands-on experience' }
            ].map(({ level, description }) => (
              <div key={level} className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                <ProficiencyIndicator level={level} years={0} />
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Looking for someone with these technical skills for your next project?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 dark:bg-primary-500 dark:hover:bg-primary-600 h-12 px-6 text-lg transform hover:scale-105 transition-transform duration-200"
            >
              Discuss Your Project
            </a>
            <a
              href="/experience"
              className="inline-flex items-center justify-center font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-primary-500 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 h-12 px-6 text-lg transform hover:scale-105 transition-transform duration-200"
            >
              View Experience
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}