'use client'

import { useEffect, useRef, useState } from 'react'

interface UseIntersectionObserverOptions {
  threshold?: number | number[]
  rootMargin?: string
  triggerOnce?: boolean
  skip?: boolean
  initialIsIntersecting?: boolean
}

interface IntersectionObserverEntry {
  isIntersecting: boolean
  intersectionRatio: number
  boundingClientRect: DOMRectReadOnly
  intersectionRect: DOMRectReadOnly
  rootBounds: DOMRectReadOnly | null
  target: Element
  time: number
}

export function useIntersectionObserver<T extends Element = HTMLDivElement>(
  options: UseIntersectionObserverOptions = {}
): [React.RefObject<T>, boolean, IntersectionObserverEntry | null] {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = false,
    skip = false,
    initialIsIntersecting = false
  } = options

  const [isIntersecting, setIsIntersecting] = useState(initialIsIntersecting)
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null)
  const [hasTriggered, setHasTriggered] = useState(false)
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    
    // Skip if no element, skip flag is true, or already triggered (when triggerOnce is true)
    if (!element || skip || (triggerOnce && hasTriggered)) {
      return
    }

    // Check if IntersectionObserver is supported
    if (typeof IntersectionObserver === 'undefined') {
      // Fallback: assume element is intersecting if no support
      setIsIntersecting(true)
      return
    }

    const observer = new IntersectionObserver(
      ([intersectionEntry]) => {
        const isElementIntersecting = intersectionEntry.isIntersecting
        
        setIsIntersecting(isElementIntersecting)
        setEntry(intersectionEntry)

        if (isElementIntersecting && triggerOnce) {
          setHasTriggered(true)
        }
      },
      {
        threshold,
        rootMargin
      }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce, skip, hasTriggered])

  // Reset hasTriggered when triggerOnce changes from true to false
  useEffect(() => {
    if (!triggerOnce) {
      setHasTriggered(false)
    }
  }, [triggerOnce])

  return [ref, isIntersecting, entry]
}

// Specialized hooks for common use cases
export function useLazyLoad<T extends Element = HTMLDivElement>(
  rootMargin: string = '50px'
): [React.RefObject<T>, boolean] {
  const [ref, isIntersecting] = useIntersectionObserver<T>({
    threshold: 0.1,
    rootMargin,
    triggerOnce: true
  })

  return [ref, isIntersecting]
}

export function useVisibility<T extends Element = HTMLDivElement>(
  threshold: number = 0.5
): [React.RefObject<T>, boolean] {
  const [ref, isIntersecting] = useIntersectionObserver<T>({
    threshold,
    triggerOnce: false
  })

  return [ref, isIntersecting]
}

export function useScrollAnimation<T extends Element = HTMLDivElement>(
  rootMargin: string = '-10% 0px -10% 0px'
): [React.RefObject<T>, boolean] {
  const [ref, isIntersecting] = useIntersectionObserver<T>({
    threshold: [0.1, 0.5, 1.0],
    rootMargin,
    triggerOnce: true
  })

  return [ref, isIntersecting]
}

// Hook for tracking multiple thresholds (useful for progressive loading)
export function useProgressiveIntersection<T extends Element = HTMLDivElement>(
  thresholds: number[] = [0.1, 0.5, 1.0]
): [React.RefObject<T>, number] {
  const [intersectionRatio, setIntersectionRatio] = useState(0)
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersectionRatio(entry.intersectionRatio)
      },
      {
        threshold: thresholds
      }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [thresholds])

  return [ref, intersectionRatio]
}

// Hook for performance-aware loading based on device capabilities
export function usePerformanceAwareIntersection<T extends Element = HTMLDivElement>(
  options: UseIntersectionObserverOptions = {}
): [React.RefObject<T>, boolean, { canLoadHeavyContent: boolean }] {
  const [canLoadHeavyContent, setCanLoadHeavyContent] = useState(false)
  const [ref, isIntersecting] = useIntersectionObserver<T>(options)

  useEffect(() => {
    // Check device performance indicators
    const checkPerformanceCapability = () => {
      // Hardware concurrency (CPU cores)
      const hasSufficientCores = navigator.hardwareConcurrency >= 4

      // Device memory (if available)
      const hasSufficientMemory = !(navigator as any).deviceMemory || (navigator as any).deviceMemory >= 2

      // Connection quality
      const connection = (navigator as any).connection
      const hasGoodConnection = 
        !connection ||
        (!connection.saveData && 
         connection.effectiveType !== 'slow-2g' && 
         connection.effectiveType !== '2g')

      // Check if device is likely mobile based on max touch points
      const isMobile = navigator.maxTouchPoints > 0 && navigator.maxTouchPoints < 10

      // Reduce heavy content loading on mobile devices with poor connections
      const shouldLoadHeavyContent = 
        hasSufficientCores &&
        hasSufficientMemory &&
        hasGoodConnection &&
        (!isMobile || hasGoodConnection)

      setCanLoadHeavyContent(shouldLoadHeavyContent)
    }

    checkPerformanceCapability()

    // Listen for connection changes
    if ((navigator as any).connection) {
      (navigator as any).connection.addEventListener('change', checkPerformanceCapability)
      
      return () => {
        (navigator as any).connection?.removeEventListener('change', checkPerformanceCapability)
      }
    }
  }, [])

  return [ref, isIntersecting, { canLoadHeavyContent }]
}

// Hook for batched intersection observations (useful for large lists)
export function useBatchedIntersectionObserver<T extends Element = HTMLDivElement>(
  elements: React.RefObject<T>[],
  options: UseIntersectionObserverOptions = {}
): boolean[] {
  const [intersections, setIntersections] = useState<boolean[]>([])

  useEffect(() => {
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIntersections(prev => {
          const newIntersections = [...prev]
          
          entries.forEach(entry => {
            const elementIndex = elements.findIndex(ref => ref.current === entry.target)
            if (elementIndex !== -1) {
              newIntersections[elementIndex] = entry.isIntersecting
            }
          })
          
          return newIntersections
        })
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px'
      }
    )

    elements.forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [elements, options.threshold, options.rootMargin])

  return intersections
}

// Utility to check IntersectionObserver support
export function isIntersectionObserverSupported(): boolean {
  return typeof window !== 'undefined' && 'IntersectionObserver' in window
}

// Factory function for creating custom intersection observer hooks
export function createIntersectionObserverHook<T extends Element = HTMLDivElement>(
  defaultOptions: UseIntersectionObserverOptions
) {
  return function useCustomIntersectionObserver(
    overrideOptions: Partial<UseIntersectionObserverOptions> = {}
  ): [React.RefObject<T>, boolean, IntersectionObserverEntry | null] {
    const mergedOptions = { ...defaultOptions, ...overrideOptions }
    return useIntersectionObserver<T>(mergedOptions)
  }
}

// Pre-configured hooks for common scenarios
export const useImageLazyLoad = createIntersectionObserverHook({
  threshold: 0.1,
  rootMargin: '50px 0px',
  triggerOnce: true
})

export const useComponentLazyLoad = createIntersectionObserverHook({
  threshold: 0.1,
  rootMargin: '100px 0px',
  triggerOnce: true
})

export const useScrollTriggerAnimation = createIntersectionObserverHook({
  threshold: 0.3,
  rootMargin: '-10% 0px',
  triggerOnce: true
})

export const useViewportTracking = createIntersectionObserverHook({
  threshold: [0, 0.25, 0.5, 0.75, 1.0],
  rootMargin: '0px',
  triggerOnce: false
})