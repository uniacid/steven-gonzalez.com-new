/**
 * Caching strategies for case study data and assets
 */

export interface CacheConfig {
  ttl: number // Time to live in milliseconds
  maxSize?: number // Maximum number of items in cache
  strategy: 'lru' | 'lfu' | 'fifo' // Cache eviction strategy
}

export interface CacheEntry<T = any> {
  data: T
  timestamp: number
  expiresAt: number
  accessCount: number
  lastAccessed: number
}

// LRU Cache implementation
export class LRUCache<T = any> {
  private cache = new Map<string, CacheEntry<T>>()
  private maxSize: number
  private ttl: number

  constructor(config: CacheConfig) {
    this.maxSize = config.maxSize || 100
    this.ttl = config.ttl
  }

  get(key: string): T | null {
    const entry = this.cache.get(key)
    
    if (!entry) {
      return null
    }

    // Check if expired
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key)
      return null
    }

    // Update access information
    entry.lastAccessed = Date.now()
    entry.accessCount++

    // Move to end (most recently used)
    this.cache.delete(key)
    this.cache.set(key, entry)

    return entry.data
  }

  set(key: string, data: T): void {
    const now = Date.now()
    
    // Remove if already exists
    if (this.cache.has(key)) {
      this.cache.delete(key)
    }

    // Evict oldest if at capacity
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value
      if (firstKey !== undefined) {
        this.cache.delete(firstKey)
      }
    }

    const entry: CacheEntry<T> = {
      data,
      timestamp: now,
      expiresAt: now + this.ttl,
      accessCount: 1,
      lastAccessed: now
    }

    this.cache.set(key, entry)
  }

  has(key: string): boolean {
    return this.get(key) !== null
  }

  delete(key: string): boolean {
    return this.cache.delete(key)
  }

  clear(): void {
    this.cache.clear()
  }

  size(): number {
    return this.cache.size
  }

  keys(): string[] {
    return Array.from(this.cache.keys())
  }

  // Clean up expired entries
  cleanup(): number {
    const now = Date.now()
    let cleaned = 0

    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expiresAt) {
        this.cache.delete(key)
        cleaned++
      }
    }

    return cleaned
  }

  // Get cache statistics
  getStats() {
    const entries = Array.from(this.cache.values())
    const now = Date.now()
    
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      hitRate: this.calculateHitRate(),
      avgAccessCount: entries.reduce((sum, entry) => sum + entry.accessCount, 0) / entries.length || 0,
      expiredCount: entries.filter(entry => now > entry.expiresAt).length
    }
  }

  private calculateHitRate(): number {
    // This would need to be tracked separately in a real implementation
    return 0.85 // Placeholder
  }
}

// Cache configurations for different data types
export const CACHE_CONFIGS = {
  caseStudies: {
    ttl: 1000 * 60 * 15, // 15 minutes
    maxSize: 50,
    strategy: 'lru' as const
  },
  caseStudyDetails: {
    ttl: 1000 * 60 * 30, // 30 minutes
    maxSize: 20,
    strategy: 'lru' as const
  },
  images: {
    ttl: 1000 * 60 * 60, // 1 hour
    maxSize: 200,
    strategy: 'lru' as const
  },
  metadata: {
    ttl: 1000 * 60 * 60 * 2, // 2 hours
    maxSize: 100,
    strategy: 'lru' as const
  }
} as const

// Global cache instances
export const cacheInstances = {
  caseStudies: new LRUCache(CACHE_CONFIGS.caseStudies),
  caseStudyDetails: new LRUCache(CACHE_CONFIGS.caseStudyDetails),
  images: new LRUCache(CACHE_CONFIGS.images),
  metadata: new LRUCache(CACHE_CONFIGS.metadata)
}

// Browser storage integration
export class PersistentCache<T = any> extends LRUCache<T> {
  private storageKey: string
  private useStorage: boolean

  constructor(config: CacheConfig & { storageKey: string }) {
    super(config)
    this.storageKey = config.storageKey
    this.useStorage = typeof window !== 'undefined' && 'localStorage' in window
    
    if (this.useStorage) {
      this.loadFromStorage()
    }
  }

  set(key: string, data: T): void {
    super.set(key, data)
    
    if (this.useStorage) {
      this.saveToStorage()
    }
  }

  delete(key: string): boolean {
    const result = super.delete(key)
    
    if (this.useStorage && result) {
      this.saveToStorage()
    }
    
    return result
  }

  clear(): void {
    super.clear()
    
    if (this.useStorage) {
      localStorage.removeItem(this.storageKey)
    }
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.storageKey)
      if (stored) {
        const data = JSON.parse(stored)
        
        // Restore cache entries, filtering out expired ones
        const now = Date.now()
        for (const [key, entry] of Object.entries(data)) {
          const cacheEntry = entry as CacheEntry<T>
          if (now <= cacheEntry.expiresAt) {
            super.set(key, cacheEntry.data)
          }
        }
      }
    } catch (error) {
      console.warn('Failed to load cache from storage:', error)
    }
  }

  private saveToStorage(): void {
    try {
      const cacheData: Record<string, CacheEntry<T>> = {}
      
      for (const [key, entry] of (this as any).cache.entries()) {
        cacheData[key] = entry
      }
      
      localStorage.setItem(this.storageKey, JSON.stringify(cacheData))
    } catch (error) {
      console.warn('Failed to save cache to storage:', error)
    }
  }
}

// Service Worker cache integration
export class ServiceWorkerCache {
  private cacheName: string

  constructor(cacheName: string = 'case-studies-v1') {
    this.cacheName = cacheName
  }

  async get(url: string): Promise<Response | null> {
    if (typeof window === 'undefined' || !('caches' in window)) {
      return null
    }

    try {
      const cache = await caches.open(this.cacheName)
      return await cache.match(url) || null
    } catch (error) {
      console.warn('ServiceWorker cache get failed:', error)
      return null
    }
  }

  async set(url: string, response: Response): Promise<void> {
    if (typeof window === 'undefined' || !('caches' in window)) {
      return
    }

    try {
      const cache = await caches.open(this.cacheName)
      await cache.put(url, response.clone())
    } catch (error) {
      console.warn('ServiceWorker cache set failed:', error)
    }
  }

  async delete(url: string): Promise<boolean> {
    if (typeof window === 'undefined' || !('caches' in window)) {
      return false
    }

    try {
      const cache = await caches.open(this.cacheName)
      return await cache.delete(url)
    } catch (error) {
      console.warn('ServiceWorker cache delete failed:', error)
      return false
    }
  }

  async clear(): Promise<void> {
    if (typeof window === 'undefined' || !('caches' in window)) {
      return
    }

    try {
      await caches.delete(this.cacheName)
    } catch (error) {
      console.warn('ServiceWorker cache clear failed:', error)
    }
  }
}

// Cache-aware data fetching utilities
export async function cachedFetch<T>(
  url: string,
  cacheInstance: LRUCache<T>,
  options: RequestInit & { cacheKey?: string } = {}
): Promise<T> {
  const cacheKey = options.cacheKey || url
  
  // Try cache first
  const cached = cacheInstance.get(cacheKey)
  if (cached) {
    return cached
  }

  // Fetch from network
  const response = await fetch(url, options)
  
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`)
  }

  const data = await response.json()
  
  // Store in cache
  cacheInstance.set(cacheKey, data)
  
  return data
}

// Stale-while-revalidate pattern
export async function staleWhileRevalidate<T>(
  url: string,
  cacheInstance: LRUCache<T>,
  options: RequestInit & { 
    cacheKey?: string
    onRevalidate?: (data: T) => void 
  } = {}
): Promise<T> {
  const cacheKey = options.cacheKey || url
  const cached = cacheInstance.get(cacheKey)
  
  // Background revalidation
  const revalidate = async () => {
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const freshData = await response.json()
        cacheInstance.set(cacheKey, freshData)
        options.onRevalidate?.(freshData)
        return freshData
      }
    } catch (error) {
      console.warn('Revalidation failed:', error)
    }
  }

  // Return cached data immediately if available
  if (cached) {
    // Trigger background revalidation
    revalidate()
    return cached
  }

  // No cached data, wait for fresh data
  return revalidate() || cachedFetch(url, cacheInstance, options)
}

// Cache invalidation strategies
export class CacheInvalidator {
  private caches: Map<string, LRUCache> = new Map()

  addCache(name: string, cache: LRUCache): void {
    this.caches.set(name, cache)
  }

  // Invalidate by key pattern
  invalidatePattern(pattern: RegExp): number {
    let totalInvalidated = 0

    for (const cache of this.caches.values()) {
      const keys = cache.keys()
      const toDelete = keys.filter(key => pattern.test(key))
      
      toDelete.forEach(key => cache.delete(key))
      totalInvalidated += toDelete.length
    }

    return totalInvalidated
  }

  // Invalidate by tags (would need tag support in cache entries)
  invalidateTags(tags: string[]): number {
    // This would require extending the cache to support tags
    // For now, return 0 as placeholder
    return 0
  }

  // Clear all caches
  invalidateAll(): void {
    for (const cache of this.caches.values()) {
      cache.clear()
    }
  }

  // Get cache statistics
  getStats() {
    const stats: Record<string, any> = {}
    
    for (const [name, cache] of this.caches.entries()) {
      stats[name] = cache.getStats()
    }
    
    return stats
  }
}

// Global cache invalidator instance
export const cacheInvalidator = new CacheInvalidator()

// Add all cache instances to invalidator
Object.entries(cacheInstances).forEach(([name, cache]) => {
  cacheInvalidator.addCache(name, cache)
})

// Cache warming utilities
export class CacheWarmer {
  private warmedUrls = new Set<string>()

  async warmup(urls: string[], options: RequestInit = {}): Promise<void> {
    const promises = urls.map(async (url) => {
      if (this.warmedUrls.has(url)) {
        return // Already warmed
      }

      try {
        await fetch(url, { ...options, method: 'GET' })
        this.warmedUrls.add(url)
      } catch (error) {
        console.warn(`Failed to warm cache for ${url}:`, error)
      }
    })

    await Promise.allSettled(promises)
  }

  // Warm critical case study data
  async warmCaseStudies(): Promise<void> {
    const criticalUrls = [
      '/api/case-studies',
      '/api/case-studies/featured',
      // Add other critical URLs
    ]

    await this.warmup(criticalUrls)
  }

  isWarmed(url: string): boolean {
    return this.warmedUrls.has(url)
  }

  reset(): void {
    this.warmedUrls.clear()
  }
}

// Global cache warmer instance
export const cacheWarmer = new CacheWarmer()

// Cache middleware for API routes
export function createCacheMiddleware(cacheInstance: LRUCache, ttlOverride?: number) {
  return (handler: Function) => {
    return async (req: any, res: any) => {
      const cacheKey = `${req.method}:${req.url}`
      const cached = cacheInstance.get(cacheKey)

      if (cached && req.method === 'GET') {
        return res.json(cached)
      }

      // Call original handler
      const originalJson = res.json.bind(res)
      res.json = (data: any) => {
        // Cache successful GET responses
        if (req.method === 'GET' && res.statusCode < 400) {
          if (ttlOverride) {
            // Create temporary cache with override TTL
            const tempEntry = {
              data,
              timestamp: Date.now(),
              expiresAt: Date.now() + ttlOverride,
              accessCount: 1,
              lastAccessed: Date.now()
            }
            // Direct cache manipulation for TTL override
            ;(cacheInstance as any).cache.set(cacheKey, tempEntry)
          } else {
            cacheInstance.set(cacheKey, data)
          }
        }
        return originalJson(data)
      }

      return handler(req, res)
    }
  }
}

// Performance monitoring for cache
export class CachePerformanceMonitor {
  private metrics = {
    hits: 0,
    misses: 0,
    sets: 0,
    evictions: 0,
    totalFetchTime: 0,
    cacheFetchTime: 0
  }

  recordHit(): void {
    this.metrics.hits++
  }

  recordMiss(): void {
    this.metrics.misses++
  }

  recordSet(): void {
    this.metrics.sets++
  }

  recordEviction(): void {
    this.metrics.evictions++
  }

  recordFetchTime(time: number, fromCache: boolean): void {
    if (fromCache) {
      this.metrics.cacheFetchTime += time
    } else {
      this.metrics.totalFetchTime += time
    }
  }

  getMetrics() {
    const totalRequests = this.metrics.hits + this.metrics.misses
    const hitRate = totalRequests > 0 ? this.metrics.hits / totalRequests : 0
    
    return {
      ...this.metrics,
      hitRate: Math.round(hitRate * 100) / 100,
      avgCacheFetchTime: this.metrics.hits > 0 ? this.metrics.cacheFetchTime / this.metrics.hits : 0,
      avgNetworkFetchTime: this.metrics.misses > 0 ? this.metrics.totalFetchTime / this.metrics.misses : 0
    }
  }

  reset(): void {
    this.metrics = {
      hits: 0,
      misses: 0,
      sets: 0,
      evictions: 0,
      totalFetchTime: 0,
      cacheFetchTime: 0
    }
  }
}

// Global performance monitor
export const cachePerformanceMonitor = new CachePerformanceMonitor()

// Cache cleanup scheduler
export function startCacheCleanup(intervalMs: number = 1000 * 60 * 5): () => void {
  if (typeof window === 'undefined') {
    return () => {} // No-op on server
  }

  const interval = setInterval(() => {
    let totalCleaned = 0
    
    for (const cache of Object.values(cacheInstances)) {
      totalCleaned += cache.cleanup()
    }
    
    if (totalCleaned > 0) {
      console.debug(`Cleaned ${totalCleaned} expired cache entries`)
    }
  }, intervalMs)

  return () => clearInterval(interval)
}