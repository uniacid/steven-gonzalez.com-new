import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/80">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-lg font-display font-semibold text-gray-900 hover:text-gray-700 transition-colors dark:text-gray-100 dark:hover:text-gray-300"
            >
              Steven Gonzalez
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link 
                href="/experience" 
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:text-gray-100"
              >
                Experience
              </Link>
              <Link 
                href="/skills" 
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:text-gray-100"
              >
                Skills
              </Link>
              <Link 
                href="/about" 
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:text-gray-100"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:text-gray-100"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link 
              href="/case-studies/test-mdx" 
              className="hidden sm:inline-flex items-center px-3 py-1.5 text-sm bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition-colors dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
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