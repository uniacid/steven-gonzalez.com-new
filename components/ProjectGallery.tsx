'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface GalleryImage {
  src: string
  alt: string
  caption?: string
  type?: 'screenshot' | 'diagram' | 'mockup' | 'other'
  width?: number
  height?: number
}

interface GalleryVideo {
  src: string
  poster?: string
  caption?: string
  duration?: string
  width?: number
  height?: number
}

interface ProjectGalleryProps {
  images?: GalleryImage[]
  videos?: GalleryVideo[]
  title?: string
  className?: string
}

export function ProjectGallery({
  images = [],
  videos = [],
  title = 'Project Gallery',
  className = ''
}: ProjectGalleryProps) {
  const [selectedMedia, setSelectedMedia] = useState<{
    type: 'image' | 'video'
    index: number
  } | null>(null)

  const hasContent = images.length > 0 || videos.length > 0

  if (!hasContent) {
    return null
  }

  const allMedia = [
    ...images.map((img, index) => ({ type: 'image' as const, index, ...img })),
    ...videos.map((vid, index) => ({ type: 'video' as const, index, ...vid }))
  ]

  const getTypeIcon = (type?: string) => {
    switch (type) {
      case 'screenshot': return '📱'
      case 'diagram': return '📊'
      case 'mockup': return '🎨'
      default: return '🖼️'
    }
  }

  const Modal = () => {
    if (!selectedMedia) return null

    const closeModal = () => setSelectedMedia(null)

    return (
      <div 
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={closeModal}
      >
        <div className="relative max-w-6xl max-h-[90vh] w-full">
          {/* Close button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 z-10 bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            ✕
          </button>

          {selectedMedia.type === 'image' ? (
            <div className="relative">
              <Image
                src={images[selectedMedia.index].src}
                alt={images[selectedMedia.index].alt}
                width={images[selectedMedia.index].width || 1200}
                height={images[selectedMedia.index].height || 800}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              {images[selectedMedia.index].caption && (
                <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white p-3 rounded-lg">
                  <p className="text-sm">{images[selectedMedia.index].caption}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="relative">
              <video
                src={videos[selectedMedia.index].src}
                poster={videos[selectedMedia.index].poster}
                controls
                className="max-w-full max-h-[80vh] rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              {videos[selectedMedia.index].caption && (
                <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white p-3 rounded-lg">
                  <p className="text-sm">{videos[selectedMedia.index].caption}</p>
                  {videos[selectedMedia.index].duration && (
                    <span className="text-xs opacity-75">
                      Duration: {videos[selectedMedia.index].duration}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className={`card-modern p-12 shadow-soft hover:shadow-soft-lg transition-all duration-500 ${className}`}>
        <div className="mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl xl:text-5xl mb-6 text-gradient-primary">
            {title}
          </h2>
          <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Visual documentation and project screenshots
          </p>
          <div className="h-0.5 w-16 bg-gradient-to-r from-primary-500 to-accent-500 mt-4 rounded-full shadow-glow" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Images */}
          {images.map((image, index) => (
            <div
              key={`image-${index}`}
              className="group relative cursor-pointer bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-700 rounded-2xl overflow-hidden aspect-video shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle"
              onClick={() => setSelectedMedia({ type: 'image', index })}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform scale-75 group-hover:scale-100">
                  <div className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-2xl p-4 shadow-glow">
                    <svg className="w-8 h-8 text-neutral-800 dark:text-neutral-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Type indicator */}
              <div className="absolute top-4 left-4">
                <span className="bg-black/70 backdrop-blur-sm text-white px-3 py-2 rounded-xl text-sm font-semibold shadow-soft">
                  {getTypeIcon(image.type)} {image.type || 'Image'}
                </span>
              </div>

              {/* Caption preview */}
              {image.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-white text-base font-semibold truncate">
                    {image.caption}
                  </p>
                </div>
              )}
            </div>
          ))}

          {/* Videos */}
          {videos.map((video, index) => (
            <div
              key={`video-${index}`}
              className="group relative cursor-pointer bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-700 rounded-2xl overflow-hidden aspect-video shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle"
              onClick={() => setSelectedMedia({ type: 'video', index })}
            >
              {video.poster ? (
                <Image
                  src={video.poster}
                  alt={`${video.caption || 'Video'} thumbnail`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary-100/50 to-accent-100/50 dark:from-primary-900/20 dark:to-accent-900/20 flex items-center justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-800 dark:to-accent-800 rounded-2xl flex items-center justify-center shadow-soft">
                    <span className="text-3xl">🎥</span>
                  </div>
                </div>
              )}

              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/60 backdrop-blur-sm rounded-full p-6 group-hover:bg-black/80 transition-colors duration-500 shadow-glow group-hover:scale-110 transform">
                  <div className="w-0 h-0 border-l-[24px] border-l-white border-y-[12px] border-y-transparent ml-1"></div>
                </div>
              </div>

              {/* Video indicator */}
              <div className="absolute top-4 left-4">
                <span className="bg-black/70 backdrop-blur-sm text-white px-3 py-2 rounded-xl text-sm font-semibold shadow-soft">
                  🎥 Video
                </span>
              </div>

              {/* Duration */}
              {video.duration && (
                <div className="absolute top-4 right-4">
                  <span className="bg-black/70 backdrop-blur-sm text-white px-3 py-2 rounded-xl text-sm font-semibold shadow-soft">
                    {video.duration}
                  </span>
                </div>
              )}

              {/* Caption */}
              {video.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-white text-base font-semibold truncate">
                    {video.caption}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-gradient-to-r from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-700 rounded-2xl shadow-soft text-base font-medium text-neutral-600 dark:text-neutral-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>
          {images.length > 0 && `${images.length} image${images.length !== 1 ? 's' : ''}`}
          {images.length > 0 && videos.length > 0 && ' • '}
          {videos.length > 0 && `${videos.length} video${videos.length !== 1 ? 's' : ''}`}
            </span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal />
    </>
  )
}