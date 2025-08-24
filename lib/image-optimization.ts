/**
 * Image optimization utilities for case study galleries and assets
 */

export interface ImageAsset {
  src: string
  alt: string
  width?: number
  height?: number
  caption?: string
  loading?: 'eager' | 'lazy'
  placeholder?: string
  blurDataURL?: string
  quality?: number
  priority?: boolean
}

export interface ResponsiveImageConfig {
  breakpoints: { width: number; size: string }[]
  formats: ('webp' | 'avif' | 'jpeg' | 'png')[]
  quality: number
  placeholder: 'blur' | 'empty'
}

export interface OptimizedImageSizes {
  thumbnail: { width: number; height: number }
  small: { width: number; height: number }
  medium: { width: number; height: number }
  large: { width: number; height: number }
  hero: { width: number; height: number }
}

// Standard image sizes for case studies
export const CASE_STUDY_IMAGE_SIZES: OptimizedImageSizes = {
  thumbnail: { width: 300, height: 200 },
  small: { width: 600, height: 400 },
  medium: { width: 900, height: 600 },
  large: { width: 1200, height: 800 },
  hero: { width: 1920, height: 1080 }
}

// Responsive breakpoints configuration
export const RESPONSIVE_CONFIG: ResponsiveImageConfig = {
  breakpoints: [
    { width: 320, size: '320w' },
    { width: 640, size: '640w' },
    { width: 768, size: '768w' },
    { width: 1024, size: '1024w' },
    { width: 1280, size: '1280w' },
    { width: 1920, size: '1920w' }
  ],
  formats: ['webp', 'avif', 'jpeg'],
  quality: 85,
  placeholder: 'blur'
}

/**
 * Generate optimized image URLs for different sizes and formats
 */
export function generateImageSources(
  basePath: string,
  sizes: (keyof OptimizedImageSizes)[],
  formats: string[] = ['webp', 'jpeg']
): { [key: string]: string[] } {
  const sources: { [key: string]: string[] } = {}
  
  formats.forEach(format => {
    sources[format] = sizes.map(size => {
      const { width, height } = CASE_STUDY_IMAGE_SIZES[size]
      return `${basePath}/${size}.${format} ${width}w`
    })
  })
  
  return sources
}

/**
 * Generate responsive image srcSet for Next.js Image component
 */
export function generateSrcSet(
  basePath: string,
  format: string = 'webp',
  sizes: (keyof OptimizedImageSizes)[] = ['small', 'medium', 'large']
): string {
  return sizes
    .map(size => {
      const { width } = CASE_STUDY_IMAGE_SIZES[size]
      return `${basePath}/${size}.${format} ${width}w`
    })
    .join(', ')
}

/**
 * Generate sizes attribute for responsive images
 */
export function generateSizesAttribute(
  breakpoints: { breakpoint: string; size: string }[] = [
    { breakpoint: '(max-width: 640px)', size: '100vw' },
    { breakpoint: '(max-width: 768px)', size: '50vw' },
    { breakpoint: '(max-width: 1024px)', size: '33vw' },
    { breakpoint: '', size: '25vw' }
  ]
): string {
  return breakpoints
    .filter(bp => bp.breakpoint) // Filter out default size
    .map(bp => `${bp.breakpoint} ${bp.size}`)
    .concat(breakpoints.find(bp => !bp.breakpoint)?.size || '100vw')
    .join(', ')
}

/**
 * Create low-quality image placeholder (LQIP) data URL
 */
export function generateBlurDataURL(
  width: number = 10,
  height: number = 6,
  color: string = '#f3f4f6'
): string {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${color}"/>
    </svg>
  `
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

/**
 * Validate image asset properties
 */
export function validateImageAsset(asset: ImageAsset): {
  isValid: boolean
  errors: string[]
} {
  const errors: string[] = []
  
  if (!asset.src || asset.src.trim() === '') {
    errors.push('Image src is required')
  }
  
  if (!asset.alt || asset.alt.trim() === '') {
    errors.push('Image alt text is required for accessibility')
  }
  
  if (asset.width && (asset.width <= 0 || asset.width > 4000)) {
    errors.push('Image width must be between 1 and 4000 pixels')
  }
  
  if (asset.height && (asset.height <= 0 || asset.height > 4000)) {
    errors.push('Image height must be between 1 and 4000 pixels')
  }
  
  if (asset.quality && (asset.quality < 1 || asset.quality > 100)) {
    errors.push('Image quality must be between 1 and 100')
  }
  
  if (asset.alt.length > 125) {
    errors.push('Alt text should be under 125 characters for optimal accessibility')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Get optimal image size based on container dimensions
 */
export function getOptimalImageSize(
  containerWidth: number,
  containerHeight?: number,
  devicePixelRatio: number = 1
): keyof OptimizedImageSizes {
  const targetWidth = containerWidth * devicePixelRatio
  
  if (targetWidth <= 300) return 'thumbnail'
  if (targetWidth <= 600) return 'small'
  if (targetWidth <= 900) return 'medium'
  if (targetWidth <= 1200) return 'large'
  return 'hero'
}

/**
 * Calculate aspect ratio from dimensions
 */
export function calculateAspectRatio(width: number, height: number): string {
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
  const divisor = gcd(width, height)
  return `${width / divisor}/${height / divisor}`
}

/**
 * Generate image optimization config for different use cases
 */
export function getImageConfig(useCase: 'hero' | 'gallery' | 'thumbnail' | 'icon'): {
  sizes: string
  quality: number
  priority: boolean
  placeholder: 'blur' | 'empty'
} {
  switch (useCase) {
    case 'hero':
      return {
        sizes: '(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw',
        quality: 90,
        priority: true,
        placeholder: 'blur'
      }
    
    case 'gallery':
      return {
        sizes: '(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw',
        quality: 85,
        priority: false,
        placeholder: 'blur'
      }
    
    case 'thumbnail':
      return {
        sizes: '(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw',
        quality: 80,
        priority: false,
        placeholder: 'blur'
      }
    
    case 'icon':
      return {
        sizes: '64px',
        quality: 90,
        priority: false,
        placeholder: 'empty'
      }
    
    default:
      return {
        sizes: '100vw',
        quality: 85,
        priority: false,
        placeholder: 'blur'
      }
  }
}

/**
 * Performance monitoring for image loading
 */
export interface ImageLoadingMetrics {
  loadTime: number
  size: number
  format: string
  cached: boolean
  lcp?: boolean // Largest Contentful Paint
}

export function trackImageLoading(
  src: string,
  onLoad?: (metrics: ImageLoadingMetrics) => void
): void {
  if (typeof window === 'undefined') return
  
  const startTime = performance.now()
  const img = new Image()
  
  img.onload = () => {
    const loadTime = performance.now() - startTime
    const format = src.split('.').pop()?.toLowerCase() || 'unknown'
    
    // Estimate size (this would be more accurate with actual byte size)
    const estimatedSize = (img.naturalWidth * img.naturalHeight * 3) / 1024 // Rough estimate in KB
    
    const metrics: ImageLoadingMetrics = {
      loadTime,
      size: estimatedSize,
      format,
      cached: loadTime < 50 // Rough heuristic for cached images
    }
    
    onLoad?.(metrics)
  }
  
  img.src = src
}

/**
 * Preload critical images
 */
export function preloadCriticalImages(images: string[]): void {
  if (typeof window === 'undefined') return
  
  images.forEach(src => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = src
    document.head.appendChild(link)
  })
}

/**
 * Lazy load images with intersection observer
 */
export function setupLazyLoading(
  selector: string = '[data-lazy]',
  options: IntersectionObserverInit = {
    rootMargin: '50px 0px',
    threshold: 0.01
  }
): (() => void) | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null
  }
  
  const images = document.querySelectorAll(selector)
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement
        const src = img.dataset.src
        
        if (src) {
          img.src = src
          img.classList.remove('lazy')
          imageObserver.unobserve(img)
        }
      }
    })
  }, options)
  
  images.forEach(img => imageObserver.observe(img))
  
  // Return cleanup function
  return () => {
    imageObserver.disconnect()
  }
}

/**
 * Image compression utilities for client-side optimization
 */
export interface CompressionOptions {
  maxWidth?: number
  maxHeight?: number
  quality?: number
  format?: 'jpeg' | 'webp' | 'png'
}

export function compressImage(
  file: File,
  options: CompressionOptions = {}
): Promise<Blob> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    const img = new Image()
    
    img.onload = () => {
      const {
        maxWidth = 1920,
        maxHeight = 1080,
        quality = 0.85,
        format = 'jpeg'
      } = options
      
      // Calculate dimensions
      let { width, height } = img
      
      if (width > maxWidth) {
        height = (height * maxWidth) / width
        width = maxWidth
      }
      
      if (height > maxHeight) {
        width = (width * maxHeight) / height
        height = maxHeight
      }
      
      canvas.width = width
      canvas.height = height
      
      // Draw and compress
      ctx.drawImage(img, 0, 0, width, height)
      
      canvas.toBlob(
        (blob) => resolve(blob!),
        `image/${format}`,
        quality
      )
    }
    
    img.src = URL.createObjectURL(file)
  })
}

/**
 * Generate WebP fallback chain
 */
export function generateWebPFallback(basePath: string): {
  webp: string
  fallback: string
} {
  return {
    webp: basePath.replace(/\.(jpg|jpeg|png)$/i, '.webp'),
    fallback: basePath
  }
}