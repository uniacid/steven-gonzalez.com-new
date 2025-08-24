'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { 
  generateBlurDataURL, 
  getImageConfig, 
  trackImageLoading,
  type ImageLoadingMetrics 
} from '@/lib/image-optimization'

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  useCase?: 'hero' | 'gallery' | 'thumbnail' | 'icon'
  className?: string
  caption?: string
  priority?: boolean
  quality?: number
  placeholder?: string
  onLoad?: (metrics: ImageLoadingMetrics) => void
  onClick?: () => void
  loading?: 'eager' | 'lazy'
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  useCase = 'gallery',
  className = '',
  caption,
  priority,
  quality,
  placeholder,
  onLoad,
  onClick,
  loading = 'lazy'
}: OptimizedImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [loadingMetrics, setLoadingMetrics] = useState<ImageLoadingMetrics | null>(null)
  
  const config = getImageConfig(useCase)
  
  // Override config with props if provided
  const finalConfig = {
    ...config,
    quality: quality || config.quality,
    priority: priority !== undefined ? priority : config.priority
  }
  
  const blurDataURL = placeholder || generateBlurDataURL(
    Math.min(width || 10, 40),
    Math.min(height || 6, 24)
  )

  useEffect(() => {
    if (onLoad && src) {
      trackImageLoading(src, (metrics) => {
        setLoadingMetrics(metrics)
        onLoad(metrics)
      })
    }
  }, [src, onLoad])

  const handleImageLoad = () => {
    setImageLoaded(true)
    setImageError(false)
  }

  const handleImageError = () => {
    setImageError(true)
    setImageLoaded(false)
  }

  const imageElement = (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Loading skeleton */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
          <svg 
            className="w-8 h-8 text-gray-400 dark:text-gray-500" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" 
              clipRule="evenodd" 
            />
          </svg>
        </div>
      )}
      
      {/* Error state */}
      {imageError && (
        <div className="absolute inset-0 bg-gray-100 dark:bg-gray-800 flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <svg 
              className="w-8 h-8 text-gray-400 dark:text-gray-500 mx-auto mb-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" 
              />
            </svg>
            <p className="text-sm text-gray-500 dark:text-gray-400">Failed to load image</p>
          </div>
        </div>
      )}

      {/* Main image */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        } ${onClick ? 'cursor-pointer' : ''}`}
        sizes={finalConfig.sizes}
        quality={finalConfig.quality}
        priority={finalConfig.priority}
        placeholder={finalConfig.placeholder}
        blurDataURL={blurDataURL}
        loading={loading}
        onLoad={handleImageLoad}
        onError={handleImageError}
        onClick={onClick}
      />
      
      {/* Performance indicator (development only) */}
      {process.env.NODE_ENV === 'development' && loadingMetrics && (
        <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
          {Math.round(loadingMetrics.loadTime)}ms
          {loadingMetrics.cached && ' (cached)'}
        </div>
      )}
    </div>
  )

  // Wrap with figure if caption is provided
  if (caption) {
    return (
      <figure className="space-y-2">
        {imageElement}
        <figcaption className="text-sm text-gray-600 dark:text-gray-400 text-center">
          {caption}
        </figcaption>
      </figure>
    )
  }

  return imageElement
}

// Specialized components for different use cases
export function HeroImage(props: Omit<OptimizedImageProps, 'useCase'>) {
  return (
    <OptimizedImage
      {...props}
      useCase="hero"
      priority={true}
      loading="eager"
      className={`w-full h-full object-cover ${props.className || ''}`}
    />
  )
}

export function GalleryImage(props: Omit<OptimizedImageProps, 'useCase'>) {
  return (
    <OptimizedImage
      {...props}
      useCase="gallery"
      className={`w-full h-full object-cover transition-transform duration-300 hover:scale-105 ${
        props.className || ''
      }`}
    />
  )
}

export function ThumbnailImage(props: Omit<OptimizedImageProps, 'useCase'>) {
  return (
    <OptimizedImage
      {...props}
      useCase="thumbnail"
      className={`w-full h-full object-cover ${props.className || ''}`}
    />
  )
}

// Gallery grid component with optimized images
interface ImageGalleryProps {
  images: Array<{
    src: string
    alt: string
    caption?: string
    width?: number
    height?: number
  }>
  columns?: 1 | 2 | 3 | 4
  gap?: 'sm' | 'md' | 'lg'
  onImageClick?: (index: number) => void
  className?: string
}

export function ImageGallery({
  images,
  columns = 3,
  gap = 'md',
  onImageClick,
  className = ''
}: ImageGalleryProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  }
  
  const gapSize = {
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6'
  }

  return (
    <div className={`grid ${gridCols[columns]} ${gapSize[gap]} ${className}`}>
      {images.map((image, index) => (
        <div key={index} className="aspect-video relative group">
          <GalleryImage
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            caption={image.caption}
            onClick={() => onImageClick?.(index)}
            className="rounded-lg overflow-hidden"
          />
          
          {/* Overlay for interactive galleries */}
          {onImageClick && (
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300 rounded-lg flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white bg-opacity-90 rounded-full p-2">
                <svg 
                  className="w-6 h-6 text-gray-800" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" 
                  />
                </svg>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// Progressive JPEG loader for better perceived performance
interface ProgressiveImageProps extends OptimizedImageProps {
  lowQualitySrc?: string
}

export function ProgressiveImage({
  lowQualitySrc,
  ...props
}: ProgressiveImageProps) {
  const [highQualityLoaded, setHighQualityLoaded] = useState(false)
  
  return (
    <div className="relative">
      {/* Low quality placeholder */}
      {lowQualitySrc && !highQualityLoaded && (
        <OptimizedImage
          {...props}
          src={lowQualitySrc}
          quality={10}
          className={`absolute inset-0 filter blur-sm ${props.className || ''}`}
        />
      )}
      
      {/* High quality image */}
      <OptimizedImage
        {...props}
        onLoad={(metrics) => {
          setHighQualityLoaded(true)
          props.onLoad?.(metrics)
        }}
        className={`transition-opacity duration-500 ${
          highQualityLoaded ? 'opacity-100' : 'opacity-0'
        } ${props.className || ''}`}
      />
    </div>
  )
}