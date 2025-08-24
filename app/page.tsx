import { Card, CardHeader, CardContent, CardFooter } from '@/components/Card'
import { CTAButton, DownloadButton, ContactButton } from '@/components/CTAButton'
import { SkillBadge } from '@/components/SkillBadge'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="py-12 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <div className="mb-8">
            <Image
              src="/images/headshot.svg"
              alt="Steven Gonzalez"
              width={120}
              height={120}
              className="rounded-full mx-auto mb-6 border-2 border-gray-200 dark:border-gray-700"
            />
          </div>
          
          <h1 className="mb-6">
            Steven Gonzalez
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Senior Full-Stack Engineer — PHP • TypeScript • GraphQL
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            I build reliable checkout/POS systems, scale legacy stacks, and mentor teams to deliver 
            high-performance web applications with modern development practices.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <CTAButton href="/case-studies/test-mdx" variant="primary" size="lg">
              View Case Studies
            </CTAButton>
            <DownloadButton 
              href="/steven-gonzalez-resume.pdf" 
              filename="Resume" 
              variant="outline" 
              size="lg"
            />
            <ContactButton 
              type="linkedin" 
              value="https://linkedin.com/in/stevengonzalez" 
              variant="ghost" 
              size="lg"
            />
          </div>
        </section>

        {/* Skills Preview */}
        <section className="mb-16">
          <h2 className="text-center mb-8">Core Technologies</h2>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            <SkillBadge skill="PHP 8" level="primary" />
            <SkillBadge skill="TypeScript" level="primary" />
            <SkillBadge skill="GraphQL" level="primary" />
            <SkillBadge skill="Laravel" level="primary" />
            <SkillBadge skill="React" level="primary" />
            <SkillBadge skill="Next.js" level="primary" />
            <SkillBadge skill="Vue.js" level="secondary" />
            <SkillBadge skill="Angular" level="secondary" />
            <SkillBadge skill="MySQL" level="secondary" />
            <SkillBadge skill="PostgreSQL" level="secondary" />
            <SkillBadge skill="Docker" level="secondary" />
            <SkillBadge skill="AWS" level="secondary" />
          </div>
        </section>

        {/* Progress Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card variant="elevated" padding="lg">
            <CardHeader>
              <h3>Portfolio Development Progress</h3>
              <p className="text-muted-foreground">
                Phase 1: Foundation & Scaffold — Complete ✅
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Next.js 15 + TypeScript</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Tailwind CSS Design System</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">MDX Infrastructure</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Theme System</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Layout Components</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-sm text-muted-foreground">
                Ready for Phase 2: Core Pages & Content
              </p>
            </CardFooter>
          </Card>

          <Card variant="outlined" padding="lg">
            <CardHeader>
              <h3>Featured Case Studies</h3>
              <p className="text-muted-foreground">
                Real-world projects demonstrating technical expertise
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Promenade POS Integration</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    GraphQL APIs, Stripe reader integration, checkout optimization
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <SkillBadge skill="PHP" />
                    <SkillBadge skill="GraphQL" />
                    <SkillBadge skill="Stripe" />
                  </div>
                </div>
                
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">LexisNexis Risk Platform</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Government fraud detection, Angular frontend, Laravel APIs
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <SkillBadge skill="Angular" />
                    <SkillBadge skill="Laravel" />
                    <SkillBadge skill="GovCloud" />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <CTAButton href="/case-studies/test-mdx" variant="outline" className="w-full">
                View Detailed Case Studies
              </CTAButton>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}