'use client'

import { lazy, Suspense, useState, useRef, useEffect } from 'react'

// Lazy-loaded component imports
const TechnicalDetails = lazy(() => import('./TechnicalDetails').then(mod => ({ default: mod.TechnicalDetails })))
const ProjectGallery = lazy(() => import('./ProjectGallery').then(mod => ({ default: mod.ProjectGallery })))
const RelatedCaseStudies = lazy(() => import('./RelatedCaseStudies').then(mod => ({ default: mod.RelatedCaseStudies })))
const ResultsShowcase = lazy(() => import('./ResultsShowcase').then(mod => ({ default: mod.ResultsShowcase })))

// Loading skeleton components
function TechnicalDetailsSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="text-center mb-12">
        <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-64 mx-auto mb-4"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-96 mx-auto"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-xl p-6">
            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-32 mb-4"></div>
            <div className="space-y-2">
              <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
              <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
              <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-28"></div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-gray-200 dark:bg-gray-700 rounded-xl p-8">
        <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 mx-auto mb-6"></div>
        <div className="aspect-video bg-gray-300 dark:bg-gray-600 rounded"></div>
      </div>
    </div>
  )
}

function ProjectGallerySkeleton() {
  return (
    <div className="animate-pulse">
      <div className="text-center mb-12">
        <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-48 mx-auto mb-4"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-80 mx-auto"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="aspect-video bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

function RelatedCaseStudiesSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-48 mx-auto mb-8"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden">
            <div className="aspect-video bg-gray-300 dark:bg-gray-600"></div>
            <div className="p-6 space-y-3">
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
              <div className="flex flex-wrap gap-2 mt-4">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="h-6 bg-gray-300 dark:bg-gray-600 rounded-full w-16"></div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ResultsShowcaseSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="text-center mb-12">
        <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-40 mx-auto mb-4"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-72 mx-auto"></div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="text-center">
            <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded w-16 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-20 mx-auto"></div>
          </div>
        ))}
      </div>
      
      <div className="bg-gray-200 dark:bg-gray-700 rounded-xl p-8">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Intersection observer hook
interface UseIntersectionObserverOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): [React.RefObject<HTMLDivElement>, boolean] {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  
  const { threshold = 0.1, rootMargin = '50px', triggerOnce = true } = options
  
  useEffect(() => {
    const element = ref.current
    if (!element) return
    
    // If already triggered and triggerOnce is true, don't observe again
    if (hasTriggered && triggerOnce) return
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting
        setIsIntersecting(isVisible)
        
        if (isVisible && triggerOnce) {
          setHasTriggered(true)
        }
      },
      { threshold, rootMargin }
    )
    
    observer.observe(element)
    
    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce, hasTriggered])
  
  return [ref, triggerOnce ? hasTriggered || isIntersecting : isIntersecting]
}

// Lazy wrapper component with intersection observer
interface LazyComponentWrapperProps {
  children: React.ReactNode
  fallback: React.ReactNode
  threshold?: number
  rootMargin?: string
  className?: string
}

function LazyComponentWrapper({
  children,
  fallback,
  threshold = 0.1,
  rootMargin = '100px',
  className = ''
}: LazyComponentWrapperProps) {
  const [ref, isIntersecting] = useIntersectionObserver({
    threshold,
    rootMargin,
    triggerOnce: true
  })
  
  return (
    <div ref={ref} className={className}>
      {isIntersecting ? children : fallback}
    </div>
  )
}

// Specific lazy-loaded components with their props
interface LazyTechnicalDetailsProps {
  caseStudy: {
    title: string
    stack: string[]
    technologies: {
      backend: string[]
      frontend: string[]
      infrastructure: string[]
      payments: string[]
    }
  }
  className?: string
}

export function LazyTechnicalDetails({ caseStudy, className }: LazyTechnicalDetailsProps) {
  return (
    <LazyComponentWrapper
      fallback={<TechnicalDetailsSkeleton />}
      className={className}
      rootMargin="200px"
    >
      <Suspense fallback={<TechnicalDetailsSkeleton />}>
        <TechnicalDetails 
          architecture={`Built with ${caseStudy.stack?.join(', ')}`}
          integrations={caseStudy.technologies?.backend}
          className="space-y-6"
        />
      </Suspense>
    </LazyComponentWrapper>
  )
}

interface LazyProjectGalleryProps {
  images: Array<{
    src: string
    alt: string
    caption?: string
  }>
  caseStudySlug: string
  className?: string
}

export function LazyProjectGallery({ images, caseStudySlug, className }: LazyProjectGalleryProps) {
  return (
    <LazyComponentWrapper
      fallback={<ProjectGallerySkeleton />}
      className={className}
      rootMargin="300px"
    >
      <Suspense fallback={<ProjectGallerySkeleton />}>
        <ProjectGallery images={images} />
      </Suspense>
    </LazyComponentWrapper>
  )
}

interface LazyRelatedCaseStudiesProps {
  relatedStudies: Array<{
    slug: string
    title: string
    problem: string
    stack: string[]
    industry: string
    featured?: boolean
  }>
  currentSlug: string
  className?: string
}

export function LazyRelatedCaseStudies({ relatedStudies, currentSlug, className }: LazyRelatedCaseStudiesProps) {
  return (
    <LazyComponentWrapper
      fallback={<RelatedCaseStudiesSkeleton />}
      className={className}
      rootMargin="400px"
    >
      <Suspense fallback={<RelatedCaseStudiesSkeleton />}>
        <RelatedCaseStudies currentSlug={currentSlug} />
      </Suspense>
    </LazyComponentWrapper>
  )
}

interface LazyResultsShowcaseProps {
  results: {
    metrics: Array<{
      value: string
      label: string
      change?: string
    }>
    outcomes: string[]
    impact: string
  }
  className?: string
}

export function LazyResultsShowcase({ results, className }: LazyResultsShowcaseProps) {
  return (
    <LazyComponentWrapper
      fallback={<ResultsShowcaseSkeleton />}
      className={className}
      rootMargin="300px"
    >
      <Suspense fallback={<ResultsShowcaseSkeleton />}>
        <ResultsShowcase businessImpact={results.metrics?.map(m => ({ metric: m.label, value: m.value }))} />
      </Suspense>
    </LazyComponentWrapper>
  )
}

// Progressive enhancement component that loads additional features only when needed
interface ProgressiveEnhancementProps {
  children: React.ReactNode
  enhancedChildren?: React.ReactNode
  triggerCondition?: () => boolean
  fallback?: React.ReactNode
}

export function ProgressiveEnhancement({
  children,
  enhancedChildren,
  triggerCondition,
  fallback
}: ProgressiveEnhancementProps) {
  const [shouldEnhance, setShouldEnhance] = useState(false)
  const [isEnhanced, setIsEnhanced] = useState(false)
  
  useEffect(() => {
    // Check if we should enhance based on device capabilities
    const canEnhance = 
      'IntersectionObserver' in window &&
      'requestIdleCallback' in window &&
      (navigator as any).connection?.effectiveType !== 'slow-2g' &&
      !(navigator as any).connection?.saveData
    
    if (canEnhance && (!triggerCondition || triggerCondition())) {
      // Use requestIdleCallback to avoid blocking critical rendering
      const idleCallback = window.requestIdleCallback || ((cb: () => void) => setTimeout(cb, 1))
      
      idleCallback(() => {
        setShouldEnhance(true)
        setIsEnhanced(true)
      })
    }
  }, [triggerCondition])
  
  if (shouldEnhance && enhancedChildren) {
    return (
      <Suspense fallback={fallback || children}>
        {isEnhanced ? enhancedChildren : children}
      </Suspense>
    )
  }
  
  return <>{children}</>
}

// Lazy image gallery with progressive loading
interface LazyImageGalleryProps {
  images: Array<{
    src: string
    alt: string
    caption?: string
    thumbnail?: string
  }>
  onImageClick?: (index: number) => void
  className?: string
}

export function LazyImageGallery({ images, onImageClick, className }: LazyImageGalleryProps) {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set([0, 1])) // Load first 2 images initially
  
  const loadMoreImages = (startIndex: number, count: number = 3) => {
    setLoadedImages(prev => {
      const newSet = new Set(prev)
      for (let i = startIndex; i < Math.min(startIndex + count, images.length); i++) {
        newSet.add(i)
      }
      return newSet
    })
  }
  
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {images.map((image, index) => (
        <LazyImageItem
          key={index}
          image={image}
          index={index}
          isLoaded={loadedImages.has(index)}
          onVisible={() => {
            if (!loadedImages.has(index)) {
              loadMoreImages(index, 2) // Load current + next image
            }
          }}
          onClick={() => onImageClick?.(index)}
        />
      ))}
    </div>
  )
}

interface LazyImageItemProps {
  image: {
    src: string
    alt: string
    caption?: string
    thumbnail?: string
  }
  index: number
  isLoaded: boolean
  onVisible: () => void
  onClick?: () => void
}

function LazyImageItem({ image, index, isLoaded, onVisible, onClick }: LazyImageItemProps) {
  const [ref, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '50px',
    triggerOnce: true
  })
  
  useEffect(() => {
    if (isIntersecting) {
      onVisible()
    }
  }, [isIntersecting, onVisible])
  
  return (
    <div ref={ref} className="aspect-video relative group">
      {isLoaded ? (
        <>
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105 cursor-pointer"
            loading="lazy"
            onClick={onClick}
          />
          {image.caption && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-lg">
              <p className="text-white text-sm">{image.caption}</p>
            </div>
          )}
        </>
      ) : (
        <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </div>
  )
}

// Performance-aware lazy loading hook
export function usePerformanceAwareLazyLoading() {
  const [canLoadHeavyContent, setCanLoadHeavyContent] = useState(false)
  
  useEffect(() => {
    // Check device capabilities and network conditions
    const isHighPerformanceDevice = 
      navigator.hardwareConcurrency > 2 &&
      (navigator as any).deviceMemory > 2
    
    const isGoodConnection = 
      !(navigator as any).connection?.saveData &&
      (navigator as any).connection?.effectiveType !== 'slow-2g' &&
      (navigator as any).connection?.effectiveType !== '2g'
    
    const hasIdleTime = 'requestIdleCallback' in window
    
    if (isHighPerformanceDevice && isGoodConnection && hasIdleTime) {
      const idleCallback = window.requestIdleCallback || ((cb: () => void) => setTimeout(cb, 100))
      
      idleCallback(() => {
        setCanLoadHeavyContent(true)
      })
    }
  }, [])
  
  return canLoadHeavyContent
}