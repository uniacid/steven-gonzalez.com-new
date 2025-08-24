import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-lg font-display font-semibold text-foreground hover:text-accent-foreground transition-colors"
            >
              Steven Gonzalez
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link 
                href="/experience" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Experience
              </Link>
              <Link 
                href="/skills" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Skills
              </Link>
              <Link 
                href="/about" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link 
              href="/case-studies/test-mdx" 
              className="hidden sm:inline-flex items-center px-3 py-1.5 text-sm bg-accent text-accent-foreground rounded-md hover:bg-accent/80 transition-colors"
            >
              View Case Studies
            </Link>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}