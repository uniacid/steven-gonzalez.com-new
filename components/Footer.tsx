import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-display font-semibold mb-3">Steven Gonzalez</h3>
            <p className="text-sm text-muted-foreground">
              Senior Full-Stack Engineer specializing in scalable web applications and modern development practices.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Navigation</h4>
            <div className="space-y-2">
              <Link href="/experience" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Experience
              </Link>
              <Link href="/skills" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Skills
              </Link>
              <Link href="/about" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/contact" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Case Studies</h4>
            <div className="space-y-2">
              <Link href="/case-studies/test-mdx" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                MDX Infrastructure
              </Link>
              <span className="block text-sm text-muted-foreground">Promenade POS (Coming Soon)</span>
              <span className="block text-sm text-muted-foreground">LexisNexis Risk (Coming Soon)</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Connect</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                LinkedIn
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                GitHub
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Resume (PDF)
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Steven Gonzalez. Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}