'use client'

import { useEffect, useRef, useState } from 'react'
import { 
  performanceCollector, 
  caseStudyPerformanceTracker, 
  performanceAnalytics, 
  performanceBudget,
  usePerformanceMonitoring 
} from '@/lib/performance-monitoring'

interface PerformanceMonitorProps {
  pageName: string
  enabled?: boolean
  debug?: boolean
  children?: React.ReactNode
}

export function PerformanceMonitor({ 
  pageName, 
  enabled = true, 
  debug = process.env.NODE_ENV === 'development',
  children 
}: PerformanceMonitorProps) {
  const { startTiming, recordMetric } = usePerformanceMonitoring(pageName)
  const mountTimeRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return

    // Start timing page mount
    mountTimeRef.current = startTiming('page-mount')

    // Track page view
    recordMetric('page-view', 1)

    // Start case study specific tracking
    caseStudyPerformanceTracker.startTimer(`${pageName}-load`)

    // Track DOM content loaded
    if (document.readyState === 'loading') {
      const handleDOMContentLoaded = () => {
        caseStudyPerformanceTracker.endTimer(`${pageName}-dom-ready`)
        document.removeEventListener('DOMContentLoaded', handleDOMContentLoaded)
      }
      
      caseStudyPerformanceTracker.startTimer(`${pageName}-dom-ready`)
      document.addEventListener('DOMContentLoaded', handleDOMContentLoaded)
    }

    return () => {
      // End timing on unmount
      if (mountTimeRef.current) {
        mountTimeRef.current()
      }
      
      caseStudyPerformanceTracker.endTimer(`${pageName}-load`)
    }
  }, [enabled, pageName, startTiming, recordMetric])

  // Debug overlay (development only)
  if (debug && enabled && typeof window !== 'undefined') {
    return (
      <>
        {children}
        <PerformanceDebugOverlay pageName={pageName} />
      </>
    )
  }

  return <>{children}</>
}

// Debug overlay component
function PerformanceDebugOverlay({ pageName }: { pageName: string }) {
  const [metrics, setMetrics] = useState<any>({})
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateMetrics = () => {
      const report = performanceCollector.getReport()
      const caseStudyMetrics = caseStudyPerformanceTracker.getMetrics()
      
      setMetrics({
        webVitals: report.webVitals,
        customMetrics: report.customMetrics,
        caseStudyMetrics
      })
    }

    // Update metrics periodically
    const interval = setInterval(updateMetrics, 1000)
    updateMetrics()

    return () => clearInterval(interval)
  }, [])

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 z-[9999] bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-mono shadow-lg hover:bg-blue-700 transition-colors"
        style={{ fontFamily: 'monospace' }}
      >
        📊 Perf
      </button>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-[9999] bg-black bg-opacity-90 text-white p-4 rounded-lg max-w-md text-xs font-mono shadow-xl">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-bold">Performance - {pageName}</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white"
        >
          ✕
        </button>
      </div>
      
      <div className="space-y-2 max-h-64 overflow-y-auto">
        <div>
          <h4 className="text-yellow-400 font-semibold">Web Vitals</h4>
          {Object.entries(metrics.webVitals || {}).map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span className="uppercase">{key}:</span>
              <span className={getMetricColor(key, value as number)}>
                {typeof value === 'number' ? Math.round(value) : String(value)}
                {key === 'cls' ? '' : 'ms'}
              </span>
            </div>
          ))}
        </div>
        
        <div>
          <h4 className="text-green-400 font-semibold">Custom Metrics</h4>
          {Object.entries(metrics.customMetrics || {}).map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
              <span className="text-blue-300">
                {typeof value === 'number' ? Math.round(value) : String(value)}ms
              </span>
            </div>
          ))}
        </div>
        
        <div>
          <h4 className="text-purple-400 font-semibold">Case Study Metrics</h4>
          {Object.entries(metrics.caseStudyMetrics || {}).map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span className="text-xs">{key}:</span>
              <span className="text-purple-300">
                {Math.round(value as number)}ms
              </span>
            </div>
          ))}
        </div>
        
        <div className="pt-2 border-t border-gray-600">
          <div className="text-gray-400 text-xs">
            Memory: {(performance as any)?.memory?.usedJSHeapSize 
              ? Math.round((performance as any).memory.usedJSHeapSize / 1024 / 1024) + 'MB'
              : 'N/A'}
          </div>
          <div className="text-gray-400 text-xs">
            Connection: {(navigator as any)?.connection?.effectiveType || 'Unknown'}
          </div>
        </div>
      </div>
    </div>
  )
}

function getMetricColor(metric: string, value: number): string {
  const thresholds: Record<string, { good: number; poor: number }> = {
    fcp: { good: 1800, poor: 3000 },
    lcp: { good: 2500, poor: 4000 },
    fid: { good: 100, poor: 300 },
    cls: { good: 0.1, poor: 0.25 },
    ttfb: { good: 800, poor: 1800 },
    inp: { good: 200, poor: 500 }
  }

  const threshold = thresholds[metric]
  if (!threshold) return 'text-gray-300'

  if (value <= threshold.good) return 'text-green-400'
  if (value <= threshold.poor) return 'text-yellow-400'
  return 'text-red-400'
}

// Component to track specific operations
interface PerformanceTrackerProps {
  name: string
  onComplete?: (duration: number) => void
  children: (props: { startTracking: () => () => void }) => React.ReactNode
}

export function PerformanceTracker({ name, onComplete, children }: PerformanceTrackerProps) {
  const startTracking = () => {
    const startTime = performance.now()
    
    return () => {
      const duration = performance.now() - startTime
      onComplete?.(duration)
      
      // Record in global tracker
      performanceCollector.recordCustomMetric('componentMountTime', duration)
      
      // Emit custom event
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('performance-tracking', {
          detail: { name, duration, timestamp: Date.now() }
        }))
      }
    }
  }

  return <>{children({ startTracking })}</>
}

// Hook for tracking async operations
export function useAsyncPerformanceTracking() {
  const trackAsyncOperation = async <T,>(
    name: string,
    operation: () => Promise<T>
  ): Promise<T> => {
    const startTime = performance.now()
    
    try {
      const result = await operation()
      const duration = performance.now() - startTime
      
      caseStudyPerformanceTracker.trackDataFetch(name, startTime, performance.now())
      
      return result
    } catch (error) {
      const duration = performance.now() - startTime
      
      // Track failed operations too
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('performance-error', {
          detail: { name, duration, error: error instanceof Error ? error.message : 'Unknown error' }
        }))
      }
      
      throw error
    }
  }

  return { trackAsyncOperation }
}

// Component for tracking image loading performance
interface PerformanceImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  trackingName?: string
  onLoadComplete?: (duration: number) => void
}

export function PerformanceImage({ 
  trackingName, 
  onLoadComplete, 
  onLoad,
  ...props 
}: PerformanceImageProps) {
  const startTime = useRef<number>(0)

  useEffect(() => {
    startTime.current = performance.now()
  }, [props.src])

  const handleLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const duration = performance.now() - startTime.current
    
    if (trackingName && props.src) {
      caseStudyPerformanceTracker.trackImageLoad(props.src, duration)
    }
    
    onLoadComplete?.(duration)
    onLoad?.(event)
  }

  return <img {...props} onLoad={handleLoad} alt={props.alt || ''} />
}

// Performance budget checker component
export function PerformanceBudgetChecker({ 
  enabled = process.env.NODE_ENV === 'development' 
}: { 
  enabled?: boolean 
}) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return

    const checkBudget = () => {
      const report = performanceCollector.getReport()
      const combined = { ...report.webVitals, ...report.customMetrics }
      const budgetResult = performanceBudget.checkBudget(combined)
      
      if (!budgetResult.passed) {
        console.group('⚠️ Performance Budget Violations')
        budgetResult.violations.forEach(violation => {
          const color = violation.severity === 'error' ? 'color: red' : 'color: orange'
          console.log(
            `%c${violation.metric}: ${Math.round(violation.value)}ms (budget: ${violation.budget}ms)`,
            color
          )
        })
        console.groupEnd()
      }
    }

    // Check budget after page load
    const timer = setTimeout(checkBudget, 3000)

    return () => clearTimeout(timer)
  }, [enabled])

  return null
}

// Component to export performance data
export function PerformanceDataExporter({ 
  enabled = process.env.NODE_ENV === 'development' 
}: { 
  enabled?: boolean 
}) {
  if (!enabled) return null

  const exportData = () => {
    const data = performanceAnalytics.exportData()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    
    const a = document.createElement('a')
    a.href = url
    a.download = `performance-data-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    
    URL.revokeObjectURL(url)
  }

  return (
    <button
      onClick={exportData}
      className="fixed top-4 right-4 z-[9999] bg-green-600 text-white px-3 py-2 rounded-lg text-xs font-mono shadow-lg hover:bg-green-700 transition-colors"
      title="Export Performance Data"
    >
      📁 Export
    </button>
  )
}

// Main performance provider component
interface PerformanceProviderProps {
  children: React.ReactNode
  enabled?: boolean
  debug?: boolean
  budgetChecking?: boolean
}

export function PerformanceProvider({ 
  children, 
  enabled = true, 
  debug = process.env.NODE_ENV === 'development',
  budgetChecking = true
}: PerformanceProviderProps) {
  return (
    <>
      {children}
      {enabled && budgetChecking && <PerformanceBudgetChecker enabled={debug} />}
      {debug && <PerformanceDataExporter enabled={debug} />}
    </>
  )
}