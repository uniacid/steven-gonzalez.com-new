import React, { ReactNode, ButtonHTMLAttributes } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface CTAButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  external?: boolean
  download?: boolean | string
  className?: string
}

export function CTAButton({ 
  children, 
  variant = 'primary', 
  size = 'md',
  href,
  external = false,
  download,
  className = '',
  ...props 
}: CTAButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md'
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 focus:ring-primary-500 shadow-soft hover:shadow-glow dark:from-primary-500 dark:via-primary-400 dark:to-primary-500 dark:hover:from-primary-600 dark:hover:via-primary-500 dark:hover:to-primary-600',
    secondary: 'bg-gradient-to-r from-neutral-100 via-white to-neutral-100 text-neutral-900 hover:from-neutral-200 hover:via-neutral-100 hover:to-neutral-200 focus:ring-neutral-500 border border-neutral-200/50 shadow-soft hover:shadow-soft-lg dark:from-neutral-800 dark:via-neutral-700 dark:to-neutral-800 dark:text-neutral-100 dark:hover:from-neutral-700 dark:hover:via-neutral-600 dark:hover:to-neutral-700 dark:border-neutral-600/50',
    outline: 'border border-neutral-300 bg-white/80 backdrop-blur-sm text-neutral-700 hover:bg-neutral-50 focus:ring-primary-500 shadow-soft hover:shadow-soft-lg dark:border-neutral-600 dark:bg-neutral-900/80 dark:text-neutral-300 dark:hover:bg-neutral-800',
    ghost: 'text-neutral-700 hover:bg-neutral-100/80 backdrop-blur-sm focus:ring-primary-500 rounded-2xl dark:text-neutral-300 dark:hover:bg-neutral-800/80'
  }

  const sizeClasses = {
    sm: 'h-9 px-4 text-sm rounded-xl',
    md: 'h-11 px-6 rounded-xl',
    lg: 'h-14 px-8 text-lg rounded-2xl'
  }

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  )

  if (href) {
    if (external) {
      return (
        <a 
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          download={download}
        >
          {children}
          <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      )
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

// Specialized CTA components for common use cases
interface DownloadButtonProps extends Omit<CTAButtonProps, 'children' | 'href'> {
  href: string
  filename: string
}

export function DownloadButton({ href, filename, ...props }: DownloadButtonProps) {
  return (
    <CTAButton {...props} href={href} external download>
      <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Download {filename}
    </CTAButton>
  )
}

interface ContactButtonProps extends Omit<CTAButtonProps, 'children' | 'href' | 'type'> {
  type: 'email' | 'phone' | 'linkedin'
  value: string
}

export function ContactButton({ type, value, ...props }: ContactButtonProps) {
  const getHref = () => {
    switch (type) {
      case 'email':
        return `mailto:${value}`
      case 'phone':
        return `tel:${value}`
      case 'linkedin':
        return value
      default:
        return value
    }
  }

  const getIcon = () => {
    switch (type) {
      case 'email':
        return (
          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        )
      case 'phone':
        return (
          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        )
      case 'linkedin':
        return (
          <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        )
    }
  }

  const getLabel = () => {
    switch (type) {
      case 'email':
        return 'Send Email'
      case 'phone':
        return 'Call Now'
      case 'linkedin':
        return 'LinkedIn Profile'
      default:
        return 'Contact'
    }
  }

  return (
    <CTAButton {...props} href={getHref()} external={type === 'linkedin'}>
      {getIcon()}
      {getLabel()}
    </CTAButton>
  )
}