/**
 * Performance monitoring utilities for case study pages
 */

export interface PerformanceMetric {
  name: string
  value: number
  rating: 'good' | 'needs-improvement' | 'poor'
  timestamp: number
  url?: string
  userAgent?: string
}

export interface WebVitalsMetrics {
  fcp?: number // First Contentful Paint
  lcp?: number // Largest Contentful Paint
  fid?: number // First Input Delay
  cls?: number // Cumulative Layout Shift
  ttfb?: number // Time to First Byte
  inp?: number // Interaction to Next Paint
}

export interface CustomMetrics {
  caseStudyLoadTime?: number
  imageLoadTime?: number
  componentMountTime?: number
  dataFetchTime?: number
  searchPerformance?: number
}

export interface PerformanceReport {
  webVitals: WebVitalsMetrics
  customMetrics: CustomMetrics
  resourceTiming: PerformanceResourceTiming[]
  navigationTiming: PerformanceNavigationTiming | null
  memoryInfo?: any
  connection?: any
  deviceInfo: {
    deviceMemory?: number
    hardwareConcurrency?: number
    maxTouchPoints?: number
  }
  timestamp: number
  url: string
}

// Web Vitals thresholds
export const THRESHOLDS = {
  fcp: { good: 1800, poor: 3000 },
  lcp: { good: 2500, poor: 4000 },
  fid: { good: 100, poor: 300 },
  cls: { good: 0.1, poor: 0.25 },
  ttfb: { good: 800, poor: 1800 },
  inp: { good: 200, poor: 500 }
} as const

// Performance metrics collector
export class PerformanceCollector {
  private metrics: PerformanceMetric[] = []
  private webVitals: WebVitalsMetrics = {}
  private customMetrics: CustomMetrics = {}
  private observers: Map<string, PerformanceObserver> = new Map()

  constructor() {
    if (typeof window !== 'undefined') {
      this.initializeObservers()
    }
  }

  private initializeObservers(): void {
    // Largest Contentful Paint
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((entryList) => {
          const entries = entryList.getEntries()
          const lastEntry = entries[entries.length - 1] as any
          if (lastEntry) {
            this.recordWebVital('lcp', lastEntry.startTime)
          }
        })
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true })
        this.observers.set('lcp', lcpObserver)
      } catch (error) {
        console.warn('LCP observer failed:', error)
      }

      // First Input Delay
      try {
        const fidObserver = new PerformanceObserver((entryList) => {
          const entries = entryList.getEntries()
          entries.forEach((entry: any) => {
            this.recordWebVital('fid', entry.processingStart - entry.startTime)
          })
        })
        fidObserver.observe({ type: 'first-input', buffered: true })
        this.observers.set('fid', fidObserver)
      } catch (error) {
        console.warn('FID observer failed:', error)
      }

      // Cumulative Layout Shift
      try {
        const clsObserver = new PerformanceObserver((entryList) => {
          let clsValue = 0
          const entries = entryList.getEntries()
          entries.forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value
            }
          })
          this.recordWebVital('cls', clsValue)
        })
        clsObserver.observe({ type: 'layout-shift', buffered: true })
        this.observers.set('cls', clsObserver)
      } catch (error) {
        console.warn('CLS observer failed:', error)
      }

      // Resource timing
      try {
        const resourceObserver = new PerformanceObserver((entryList) => {
          const entries = entryList.getEntries()
          this.processResourceTiming(entries as PerformanceResourceTiming[])
        })
        resourceObserver.observe({ type: 'resource', buffered: true })
        this.observers.set('resource', resourceObserver)
      } catch (error) {
        console.warn('Resource observer failed:', error)
      }
    }

    // First Contentful Paint (from paint timing API)
    if ('performance' in window && 'getEntriesByType' in performance) {
      const paintEntries = performance.getEntriesByType('paint')
      const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint')
      if (fcpEntry) {
        this.recordWebVital('fcp', fcpEntry.startTime)
      }
    }

    // Navigation timing
    if ('performance' in window && 'getEntriesByType' in performance) {
      const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
      if (navEntries.length > 0) {
        const navTiming = navEntries[0]
        this.recordWebVital('ttfb', navTiming.responseStart - navTiming.requestStart)
      }
    }
  }

  private recordWebVital(name: keyof WebVitalsMetrics, value: number): void {
    this.webVitals[name] = value
    
    const threshold = THRESHOLDS[name as keyof typeof THRESHOLDS]
    let rating: 'good' | 'needs-improvement' | 'poor' = 'good'
    
    if (threshold) {
      if (value > threshold.poor) {
        rating = 'poor'
      } else if (value > threshold.good) {
        rating = 'needs-improvement'
      }
    }

    this.addMetric({
      name,
      value,
      rating,
      timestamp: Date.now(),
      url: window.location.href
    })
  }

  private processResourceTiming(entries: PerformanceResourceTiming[]): void {
    entries.forEach(entry => {
      // Track image loading performance
      if (entry.name.match(/\.(jpg|jpeg|png|webp|avif|svg)$/i)) {
        const loadTime = entry.responseEnd - entry.startTime
        this.recordCustomMetric('imageLoadTime', loadTime)
      }
    })
  }

  public recordCustomMetric(name: keyof CustomMetrics, value: number): void {
    this.customMetrics[name] = value
    
    this.addMetric({
      name,
      value,
      rating: this.rateCustomMetric(name, value),
      timestamp: Date.now(),
      url: window.location.href
    })
  }

  private rateCustomMetric(name: keyof CustomMetrics, value: number): 'good' | 'needs-improvement' | 'poor' {
    // Custom thresholds for our metrics
    const customThresholds = {
      caseStudyLoadTime: { good: 1000, poor: 3000 },
      imageLoadTime: { good: 500, poor: 2000 },
      componentMountTime: { good: 100, poor: 500 },
      dataFetchTime: { good: 200, poor: 1000 },
      searchPerformance: { good: 50, poor: 200 }
    }

    const threshold = customThresholds[name]
    if (!threshold) return 'good'

    if (value > threshold.poor) return 'poor'
    if (value > threshold.good) return 'needs-improvement'
    return 'good'
  }

  private addMetric(metric: PerformanceMetric): void {
    this.metrics.push(metric)
    
    // Emit custom event for external listeners
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('performance-metric', {
        detail: metric
      }))
    }
  }

  public getReport(): PerformanceReport {
    // Same feature check as initializeObservers: not every environment that has
    // a window implements the Performance Timeline API (jsdom does not)
    const hasTimeline = typeof window !== 'undefined'
      && 'performance' in window
      && 'getEntriesByType' in performance

    const resourceTiming = hasTimeline
      ? (performance.getEntriesByType('resource') as PerformanceResourceTiming[])
      : []
    
    const navigationTiming = hasTimeline
      ? (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming || null)
      : null

    return {
      webVitals: this.webVitals,
      customMetrics: this.customMetrics,
      resourceTiming,
      navigationTiming,
      memoryInfo: (window as any)?.performance?.memory,
      connection: (navigator as any)?.connection,
      deviceInfo: {
        deviceMemory: (navigator as any)?.deviceMemory,
        hardwareConcurrency: navigator?.hardwareConcurrency,
        maxTouchPoints: navigator?.maxTouchPoints
      },
      timestamp: Date.now(),
      url: window.location.href
    }
  }

  public getMetrics(): PerformanceMetric[] {
    return [...this.metrics]
  }

  public clearMetrics(): void {
    this.metrics = []
    this.webVitals = {}
    this.customMetrics = {}
  }

  public destroy(): void {
    this.observers.forEach(observer => observer.disconnect())
    this.observers.clear()
    this.clearMetrics()
  }
}

// Global performance collector instance
export const performanceCollector = new PerformanceCollector()

// Performance monitoring hooks for React components
export function usePerformanceMonitoring(componentName: string) {
  if (typeof window === 'undefined') {
    return {
      startTiming: () => () => {},
      recordMetric: () => {},
      getComponentMetrics: () => []
    }
  }

  const startTiming = (operationName: string) => {
    const startTime = performance.now()
    
    return () => {
      const endTime = performance.now()
      const duration = endTime - startTime
      
      performanceCollector.recordCustomMetric(
        'componentMountTime',
        duration
      )
      
      // Also record as a custom event
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('component-performance', {
          detail: {
            component: componentName,
            operation: operationName,
            duration,
            timestamp: Date.now()
          }
        }))
      }
    }
  }

  const recordMetric = (metricName: string, value: number) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('custom-performance-metric', {
        detail: {
          component: componentName,
          metric: metricName,
          value,
          timestamp: Date.now()
        }
      }))
    }
  }

  const getComponentMetrics = () => {
    return performanceCollector.getMetrics().filter(
      metric => metric.name.includes(componentName)
    )
  }

  return {
    startTiming,
    recordMetric,
    getComponentMetrics
  }
}

// Case study specific performance tracking
export class CaseStudyPerformanceTracker {
  private metrics: Map<string, number> = new Map()
  private timers: Map<string, number> = new Map()

  startTimer(name: string): void {
    this.timers.set(name, performance.now())
  }

  endTimer(name: string): number | null {
    const startTime = this.timers.get(name)
    if (!startTime) return null

    const duration = performance.now() - startTime
    this.metrics.set(name, duration)
    this.timers.delete(name)

    // Record in global collector
    performanceCollector.recordCustomMetric('caseStudyLoadTime', duration)

    return duration
  }

  trackDataFetch(url: string, startTime: number, endTime: number): void {
    const duration = endTime - startTime
    this.metrics.set(`fetch:${url}`, duration)
    performanceCollector.recordCustomMetric('dataFetchTime', duration)
  }

  trackImageLoad(src: string, loadTime: number): void {
    this.metrics.set(`image:${src}`, loadTime)
    performanceCollector.recordCustomMetric('imageLoadTime', loadTime)
  }

  trackSearchPerformance(query: string, startTime: number, endTime: number, resultCount: number): void {
    const duration = endTime - startTime
    this.metrics.set(`search:${query}`, duration)
    performanceCollector.recordCustomMetric('searchPerformance', duration)

    // Emit search-specific event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('search-performance', {
        detail: {
          query,
          duration,
          resultCount,
          timestamp: Date.now()
        }
      }))
    }
  }

  getMetrics(): Record<string, number> {
    return Object.fromEntries(this.metrics)
  }

  getMetric(name: string): number | undefined {
    return this.metrics.get(name)
  }

  clearMetrics(): void {
    this.metrics.clear()
    this.timers.clear()
  }
}

// Performance budget checker
export class PerformanceBudget {
  private budgets: Record<string, number>

  constructor(budgets: Record<string, number> = {
    fcp: 1800,
    lcp: 2500,
    fid: 100,
    cls: 0.1,
    ttfb: 800,
    caseStudyLoadTime: 2000,
    imageLoadTime: 1000
  }) {
    this.budgets = budgets
  }

  checkBudget(metrics: WebVitalsMetrics & CustomMetrics): {
    passed: boolean
    violations: Array<{ metric: string; value: number; budget: number; severity: 'warning' | 'error' }>
  } {
    const violations: Array<{ metric: string; value: number; budget: number; severity: 'warning' | 'error' }> = []

    for (const [metric, budget] of Object.entries(this.budgets)) {
      const value = (metrics as any)[metric]
      if (value !== undefined && value > budget) {
        const severity = value > budget * 1.5 ? 'error' : 'warning'
        violations.push({ metric, value, budget, severity })
      }
    }

    return {
      passed: violations.length === 0,
      violations
    }
  }

  setBudget(metric: string, value: number): void {
    this.budgets[metric] = value
  }

  getBudget(metric: string): number | undefined {
    return this.budgets[metric]
  }
}

// Performance analytics and reporting
export class PerformanceAnalytics {
  private reports: PerformanceReport[] = []
  private maxReports: number = 100

  addReport(report: PerformanceReport): void {
    this.reports.push(report)
    
    // Keep only the most recent reports
    if (this.reports.length > this.maxReports) {
      this.reports = this.reports.slice(-this.maxReports)
    }
  }

  getAverageMetrics(): WebVitalsMetrics & CustomMetrics {
    if (this.reports.length === 0) return {}

    const totals: any = {}
    const counts: any = {}

    this.reports.forEach(report => {
      // Process web vitals
      Object.entries(report.webVitals).forEach(([key, value]) => {
        if (value !== undefined) {
          totals[key] = (totals[key] || 0) + value
          counts[key] = (counts[key] || 0) + 1
        }
      })

      // Process custom metrics
      Object.entries(report.customMetrics).forEach(([key, value]) => {
        if (value !== undefined) {
          totals[key] = (totals[key] || 0) + value
          counts[key] = (counts[key] || 0) + 1
        }
      })
    })

    const averages: any = {}
    Object.keys(totals).forEach(key => {
      averages[key] = totals[key] / counts[key]
    })

    return averages
  }

  getPerformanceTrends(): Record<string, Array<{ timestamp: number; value: number }>> {
    const trends: Record<string, Array<{ timestamp: number; value: number }>> = {}

    this.reports.forEach(report => {
      // Web vitals trends
      Object.entries(report.webVitals).forEach(([key, value]) => {
        if (value !== undefined) {
          if (!trends[key]) trends[key] = []
          trends[key].push({ timestamp: report.timestamp, value })
        }
      })

      // Custom metrics trends
      Object.entries(report.customMetrics).forEach(([key, value]) => {
        if (value !== undefined) {
          if (!trends[key]) trends[key] = []
          trends[key].push({ timestamp: report.timestamp, value })
        }
      })
    })

    return trends
  }

  exportData(): string {
    return JSON.stringify({
      reports: this.reports,
      averages: this.getAverageMetrics(),
      trends: this.getPerformanceTrends(),
      exportedAt: new Date().toISOString()
    }, null, 2)
  }

  importData(jsonData: string): void {
    try {
      const data = JSON.parse(jsonData)
      if (data.reports && Array.isArray(data.reports)) {
        this.reports = data.reports.slice(-this.maxReports)
      }
    } catch (error) {
      console.error('Failed to import performance data:', error)
    }
  }

  clearReports(): void {
    this.reports = []
  }
}

// Global instances
export const caseStudyPerformanceTracker = new CaseStudyPerformanceTracker()
export const performanceBudget = new PerformanceBudget()
export const performanceAnalytics = new PerformanceAnalytics()

// Auto-collect performance reports
if (typeof window !== 'undefined') {
  // Collect report on page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      const report = performanceCollector.getReport()
      performanceAnalytics.addReport(report)
    }, 1000) // Wait a bit for all metrics to be available
  })

  // Collect report before page unload
  window.addEventListener('beforeunload', () => {
    const report = performanceCollector.getReport()
    performanceAnalytics.addReport(report)
  })
}

// Development-only performance debugging
export function enablePerformanceDebugging(): () => void {
  if (process.env.NODE_ENV !== 'development') {
    return () => {}
  }

  const listeners: Array<() => void> = []

  // Log performance metrics to console
  const metricListener = (event: CustomEvent) => {
    console.group('🚀 Performance Metric')
    console.log('Metric:', event.detail.name)
    console.log('Value:', `${Math.round(event.detail.value)}ms`)
    console.log('Rating:', event.detail.rating)
    console.log('URL:', event.detail.url)
    console.groupEnd()
  }

  const componentListener = (event: CustomEvent) => {
    console.group('⚛️ Component Performance')
    console.log('Component:', event.detail.component)
    console.log('Operation:', event.detail.operation)
    console.log('Duration:', `${Math.round(event.detail.duration)}ms`)
    console.groupEnd()
  }

  window.addEventListener('performance-metric', metricListener as EventListener)
  window.addEventListener('component-performance', componentListener as EventListener)

  listeners.push(
    () => window.removeEventListener('performance-metric', metricListener as EventListener),
    () => window.removeEventListener('component-performance', componentListener as EventListener)
  )

  // Return cleanup function
  return () => {
    listeners.forEach(cleanup => cleanup())
  }
}