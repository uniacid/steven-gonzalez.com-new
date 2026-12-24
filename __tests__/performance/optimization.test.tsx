/**
 * Performance optimization tests
 * Verifies that performance optimizations are working correctly
 */

import { render, screen, waitFor } from '@testing-library/react'
import { 
  performanceCollector, 
  caseStudyPerformanceTracker,
  performanceBudget,
  THRESHOLDS
} from '@/lib/performance-monitoring'
import { 
  LRUCache, 
  cachedFetch, 
  staleWhileRevalidate,
  cacheInstances 
} from '@/lib/cache-strategies'
import { 
  generateImageSources, 
  generateSrcSet, 
  getOptimalImageSize,
  validateImageAsset 
} from '@/lib/image-optimization'

// Mock Next.js modules
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn()
  })
}))

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => (
    <img src={src} alt={alt} {...props} />
  )
}))

describe('Performance Optimization', () => {
  beforeEach(() => {
    // Reset performance collectors
    performanceCollector.clearMetrics()
    caseStudyPerformanceTracker.clearMetrics()
    
    // Clear caches
    Object.values(cacheInstances).forEach(cache => cache.clear())
  })

  describe('Performance Monitoring', () => {
    it('collects performance metrics correctly', () => {
      // Record some test metrics
      performanceCollector.recordCustomMetric('caseStudyLoadTime', 1500)
      performanceCollector.recordCustomMetric('imageLoadTime', 800)
      
      const metrics = performanceCollector.getMetrics()
      
      expect(metrics).toHaveLength(2)
      expect(metrics[0].name).toBe('caseStudyLoadTime')
      expect(metrics[0].value).toBe(1500)
      expect(metrics[0].rating).toBe('good') // Under 2000ms threshold
      
      expect(metrics[1].name).toBe('imageLoadTime')
      expect(metrics[1].value).toBe(800)
      expect(metrics[1].rating).toBe('needs-improvement') // Over 500ms threshold
    })

    it('rates metrics correctly against thresholds', () => {
      // Test Web Vitals thresholds
      performanceCollector.recordCustomMetric('caseStudyLoadTime', 500) // Good
      performanceCollector.recordCustomMetric('caseStudyLoadTime', 2500) // Needs improvement 
      performanceCollector.recordCustomMetric('caseStudyLoadTime', 4000) // Poor
      
      const metrics = performanceCollector.getMetrics()
      
      expect(metrics[0].rating).toBe('good')
      expect(metrics[1].rating).toBe('needs-improvement')
      expect(metrics[2].rating).toBe('poor')
    })

    it('generates comprehensive performance reports', () => {
      // Add some test data
      performanceCollector.recordCustomMetric('caseStudyLoadTime', 1200)
      performanceCollector.recordCustomMetric('imageLoadTime', 600)
      
      const report = performanceCollector.getReport()
      
      expect(report).toHaveProperty('webVitals')
      expect(report).toHaveProperty('customMetrics')
      expect(report).toHaveProperty('timestamp')
      expect(report).toHaveProperty('url')
      expect(report).toHaveProperty('deviceInfo')
      expect(report.customMetrics.caseStudyLoadTime).toBe(1200)
      expect(report.customMetrics.imageLoadTime).toBe(600)
    })

    it('tracks case study specific metrics', async () => {
      // Start and end a timer
      caseStudyPerformanceTracker.startTimer('page-load')
      
      // Simulate some loading time, and wait for it so the assertions run
      // inside this test instead of leaking into a later one
      await new Promise(resolve => setTimeout(resolve, 10))

      const duration = caseStudyPerformanceTracker.endTimer('page-load')
      expect(duration).toBeGreaterThan(0)
      expect(duration).toBeLessThan(100) // Should be very fast in tests
      expect(caseStudyPerformanceTracker.getMetric('page-load')).toBe(duration)
    })

    it('tracks data fetch performance', () => {
      const url = '/api/case-studies'
      // Fixed timestamps: performance.now() is fractional, so now + 250 - now
      // is not always exactly 250
      const startTime = 1000
      const endTime = startTime + 250
      
      caseStudyPerformanceTracker.trackDataFetch(url, startTime, endTime)
      
      const metrics = caseStudyPerformanceTracker.getMetrics()
      expect(metrics[`fetch:${url}`]).toBe(250)
    })

    it('tracks image load performance', () => {
      const imageSrc = '/case-studies/test/image.jpg'
      const loadTime = 500
      
      caseStudyPerformanceTracker.trackImageLoad(imageSrc, loadTime)
      
      const metrics = caseStudyPerformanceTracker.getMetrics()
      expect(metrics[`image:${imageSrc}`]).toBe(500)
    })

    it('validates performance budgets', () => {
      const testMetrics = {
        fcp: 1500, // Good
        lcp: 3000, // Needs improvement  
        cls: 0.15, // Poor
        caseStudyLoadTime: 1800 // Good
      }
      
      const budgetResult = performanceBudget.checkBudget(testMetrics)
      
      expect(budgetResult.passed).toBe(false) // CLS violation
      expect(budgetResult.violations).toHaveLength(2) // LCP and CLS
      expect(budgetResult.violations[0].metric).toBe('lcp')
      expect(budgetResult.violations[1].metric).toBe('cls')
      expect(budgetResult.violations[1].severity).toBe('warning')
    })
  })

  describe('Caching Strategies', () => {
    let testCache: LRUCache<any>

    beforeEach(() => {
      testCache = new LRUCache({
        ttl: 1000 * 60, // 1 minute
        maxSize: 5,
        strategy: 'lru'
      })
    })

    it('caches data correctly with LRU eviction', () => {
      // Fill cache to capacity
      for (let i = 0; i < 5; i++) {
        testCache.set(`key${i}`, `value${i}`)
      }
      
      expect(testCache.size()).toBe(5)
      expect(testCache.get('key0')).toBe('value0')
      
      // Add one more item to trigger eviction
      testCache.set('key5', 'value5')
      
      expect(testCache.size()).toBe(5)
      expect(testCache.get('key1')).toBeNull() // Should be evicted (least recently used)
      expect(testCache.get('key5')).toBe('value5')
    })

    it('handles cache expiration correctly', (done) => {
      const shortTtlCache = new LRUCache({
        ttl: 50, // 50ms
        maxSize: 10,
        strategy: 'lru'
      })
      
      shortTtlCache.set('test', 'value')
      expect(shortTtlCache.get('test')).toBe('value')
      
      setTimeout(() => {
        expect(shortTtlCache.get('test')).toBeNull()
        done()
      }, 100)
    })

    it('provides cache statistics', () => {
      testCache.set('key1', 'value1')
      testCache.set('key2', 'value2')
      testCache.get('key1') // Access to increase hit count
      
      const stats = testCache.getStats()
      
      expect(stats.size).toBe(2)
      expect(stats.maxSize).toBe(5)
      expect(stats).toHaveProperty('hitRate')
      expect(stats).toHaveProperty('avgAccessCount')
    })

    it('performs cached fetch correctly', async () => {
      const mockResponse = { data: 'test data' }
      
      // Mock fetch
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      })
      
      // First call should fetch from network
      const result1 = await cachedFetch('/api/test', testCache)
      expect(result1).toEqual(mockResponse)
      expect(fetch).toHaveBeenCalledTimes(1)
      
      // Second call should use cache
      const result2 = await cachedFetch('/api/test', testCache)
      expect(result2).toEqual(mockResponse)
      expect(fetch).toHaveBeenCalledTimes(1) // No additional fetch
    })

    it('implements stale-while-revalidate pattern', async () => {
      const initialData = { version: 1 }
      const updatedData = { version: 2 }
      
      // Pre-populate cache
      testCache.set('/api/stale', initialData)
      
      let revalidationCallback = jest.fn()
      
      // Mock fetch for revalidation
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(updatedData)
      })
      
      // Should return cached data immediately
      const result = await staleWhileRevalidate('/api/stale', testCache, {
        onRevalidate: revalidationCallback
      })
      
      expect(result).toEqual(initialData) // Cached data returned first
      
      // Wait for background revalidation
      await waitFor(() => {
        expect(revalidationCallback).toHaveBeenCalledWith(updatedData)
      })
      
      // Cache should now have updated data
      expect(testCache.get('/api/stale')).toEqual(updatedData)
    })

    it('cleans up expired entries', (done) => {
      const shortTtlCache = new LRUCache({
        ttl: 50,
        maxSize: 10,
        strategy: 'lru'
      })
      
      shortTtlCache.set('key1', 'value1')
      shortTtlCache.set('key2', 'value2')
      expect(shortTtlCache.size()).toBe(2)
      
      setTimeout(() => {
        const cleaned = shortTtlCache.cleanup()
        expect(cleaned).toBe(2) // Both entries should be expired and cleaned
        expect(shortTtlCache.size()).toBe(0)
        done()
      }, 100)
    })
  })

  describe('Image Optimization', () => {
    it('generates optimized image sources correctly', () => {
      const basePath = '/case-studies/test/image'
      const sizes = ['small', 'medium', 'large'] as const
      
      const sources = generateImageSources(basePath, sizes, ['webp', 'jpeg'])
      
      expect(sources.webp).toEqual([
        '/case-studies/test/image/small.webp 600w',
        '/case-studies/test/image/medium.webp 900w',
        '/case-studies/test/image/large.webp 1200w'
      ])
      
      expect(sources.jpeg).toEqual([
        '/case-studies/test/image/small.jpeg 600w',
        '/case-studies/test/image/medium.jpeg 900w',
        '/case-studies/test/image/large.jpeg 1200w'
      ])
    })

    it('generates proper srcSet for responsive images', () => {
      const basePath = '/images/hero'
      const srcSet = generateSrcSet(basePath, 'webp', ['small', 'medium', 'large'])
      
      expect(srcSet).toBe('/images/hero/small.webp 600w, /images/hero/medium.webp 900w, /images/hero/large.webp 1200w')
    })

    it('selects optimal image size based on container dimensions', () => {
      expect(getOptimalImageSize(250)).toBe('thumbnail') // ≤300
      expect(getOptimalImageSize(500)).toBe('small')     // ≤600
      expect(getOptimalImageSize(800)).toBe('medium')    // ≤900
      expect(getOptimalImageSize(1100)).toBe('large')    // ≤1200
      expect(getOptimalImageSize(1500)).toBe('hero')     // >1200
    })

    it('accounts for device pixel ratio in size selection', () => {
      // High DPI device should select larger images
      expect(getOptimalImageSize(400, undefined, 2)).toBe('medium') // 400 * 2 = 800
      expect(getOptimalImageSize(300, undefined, 3)).toBe('medium') // 300 * 3 = 900
    })

    it('validates image assets properly', () => {
      const validAsset = {
        src: '/image.jpg',
        alt: 'Test image description',
        width: 800,
        height: 600,
        quality: 85
      }
      
      const result = validateImageAsset(validAsset)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('detects validation errors in image assets', () => {
      const invalidAsset = {
        src: '',
        alt: '',
        width: -100,
        height: 5000,
        quality: 150
      }
      
      const result = validateImageAsset(invalidAsset)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Image src is required')
      expect(result.errors).toContain('Image alt text is required for accessibility')
      expect(result.errors).toContain('Image width must be between 1 and 4000 pixels')
      expect(result.errors).toContain('Image height must be between 1 and 4000 pixels')
      expect(result.errors).toContain('Image quality must be between 1 and 100')
    })

    it('warns about excessively long alt text', () => {
      const longAltText = 'A'.repeat(130) // Over 125 character limit
      
      const asset = {
        src: '/image.jpg',
        alt: longAltText
      }
      
      const result = validateImageAsset(asset)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Alt text should be under 125 characters for optimal accessibility')
    })
  })

  describe('Performance Budget Integration', () => {
    it('checks multiple metrics against budget simultaneously', () => {
      const metrics = {
        fcp: 2000,    // Needs improvement (threshold: 1800)
        lcp: 2000,    // Good (threshold: 2500)
        fid: 150,     // Needs improvement (threshold: 100)
        cls: 0.05,    // Good (threshold: 0.1)
        caseStudyLoadTime: 3500, // Poor (threshold: 2000)
        imageLoadTime: 400       // Good (threshold: 500)
      }
      
      const result = performanceBudget.checkBudget(metrics)
      
      expect(result.passed).toBe(false)
      expect(result.violations).toHaveLength(3) // fcp, fid, caseStudyLoadTime
      
      const violationMetrics = result.violations.map(v => v.metric)
      expect(violationMetrics).toContain('fcp')
      expect(violationMetrics).toContain('fid')
      expect(violationMetrics).toContain('caseStudyLoadTime')
    })

    it('assigns correct severity levels to violations', () => {
      performanceBudget.setBudget('testMetric', 1000)
      
      const result = performanceBudget.checkBudget({
        testMetric: 1200 // 20% over budget = warning
      })
      
      expect(result.violations[0].severity).toBe('warning')
      
      const severeResult = performanceBudget.checkBudget({
        testMetric: 1600 // 60% over budget = error
      })
      
      expect(severeResult.violations[0].severity).toBe('error')
    })
  })

  describe('Performance Regression Detection', () => {
    it('detects performance regressions in loading times', () => {
      const baselineMetrics = {
        caseStudyLoadTime: 1500,
        imageLoadTime: 500,
        dataFetchTime: 200
      }
      
      const currentMetrics = {
        caseStudyLoadTime: 2500, // 67% regression
        imageLoadTime: 600,      // 20% regression
        dataFetchTime: 180       // 10% improvement
      }
      
      // 10% threshold: the 20% image regression has to be reported as well
      const regressions = detectRegressions(baselineMetrics, currentMetrics, 0.1)
      
      expect(regressions).toHaveLength(2)
      expect(regressions[0].metric).toBe('caseStudyLoadTime')
      expect(regressions[0].regressionPercent).toBeCloseTo(66.67, 1)
      expect(regressions[1].metric).toBe('imageLoadTime')
      expect(regressions[1].regressionPercent).toBe(20)
    })

    it('identifies performance improvements', () => {
      const baselineMetrics = {
        caseStudyLoadTime: 2000,
        imageLoadTime: 800
      }
      
      const currentMetrics = {
        caseStudyLoadTime: 1500, // 25% improvement
        imageLoadTime: 600       // 25% improvement
      }
      
      const improvements = detectImprovements(baselineMetrics, currentMetrics)
      
      expect(improvements).toHaveLength(2)
      expect(improvements[0].metric).toBe('caseStudyLoadTime')
      expect(improvements[0].improvementPercent).toBe(25)
    })
  })

  describe('Real User Metrics (RUM) Simulation', () => {
    it('simulates realistic user interaction patterns', async () => {
      // Simulate a user journey through case studies
      const journey = [
        { action: 'page-load', duration: 1200 },
        { action: 'image-load', duration: 600 },
        { action: 'navigation', duration: 300 },
        { action: 'search', duration: 150 }
      ]
      
      journey.forEach(step => {
        caseStudyPerformanceTracker.startTimer(step.action)
        setTimeout(() => {
          caseStudyPerformanceTracker.endTimer(step.action)
        }, step.duration)
      })
      
      // Wait for all timers to complete
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const metrics = caseStudyPerformanceTracker.getMetrics()
      expect(Object.keys(metrics)).toHaveLength(4)
    })
  })
})

// Helper functions for regression detection
function detectRegressions(
  baseline: Record<string, number>, 
  current: Record<string, number>, 
  threshold: number = 0.1
): Array<{ metric: string; regressionPercent: number }> {
  const regressions: Array<{ metric: string; regressionPercent: number }> = []
  
  for (const [metric, currentValue] of Object.entries(current)) {
    const baselineValue = baseline[metric]
    if (baselineValue) {
      const regressionPercent = ((currentValue - baselineValue) / baselineValue) * 100
      if (regressionPercent > threshold * 100) {
        regressions.push({ metric, regressionPercent })
      }
    }
  }
  
  return regressions
}

function detectImprovements(
  baseline: Record<string, number>, 
  current: Record<string, number>
): Array<{ metric: string; improvementPercent: number }> {
  const improvements: Array<{ metric: string; improvementPercent: number }> = []
  
  for (const [metric, currentValue] of Object.entries(current)) {
    const baselineValue = baseline[metric]
    if (baselineValue && currentValue < baselineValue) {
      const improvementPercent = ((baselineValue - currentValue) / baselineValue) * 100
      improvements.push({ metric, improvementPercent })
    }
  }
  
  return improvements
}