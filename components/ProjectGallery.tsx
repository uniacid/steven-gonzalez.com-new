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
      <div className={`bg-card border border-border rounded-xl p-8 ${className}`}>
        <div className="mb-6">
          <h2 className="font-display font-semibold text-2xl mb-2">
            {title}
          </h2>
          <p className="text-muted-foreground">
            Visual documentation and project screenshots
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Images */}
          {images.map((image, index) => (
            <div
              key={`image-${index}`}
              className="group relative cursor-pointer bg-muted rounded-lg overflow-hidden aspect-video hover:shadow-lg transition-all duration-300"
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
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 dark:bg-black/90 rounded-full p-2">
                    <span className="text-2xl">🔍</span>
                  </div>
                </div>
              </div>

              {/* Type indicator */}
              <div className="absolute top-2 left-2">
                <span className="bg-black/50 text-white px-2 py-1 rounded text-xs font-medium">
                  {getTypeIcon(image.type)} {image.type || 'Image'}
                </span>
              </div>

              {/* Caption preview */}
              {image.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <p className="text-white text-sm font-medium truncate">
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
              className="group relative cursor-pointer bg-muted rounded-lg overflow-hidden aspect-video hover:shadow-lg transition-all duration-300"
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
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-4xl">🎥</span>
                </div>
              )}

              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/50 rounded-full p-4 group-hover:bg-black/70 transition-colors duration-300">
                  <div className="w-0 h-0 border-l-[20px] border-l-white border-y-[10px] border-y-transparent ml-1"></div>
                </div>
              </div>

              {/* Video indicator */}
              <div className="absolute top-2 left-2">
                <span className="bg-black/50 text-white px-2 py-1 rounded text-xs font-medium">
                  🎥 Video
                </span>
              </div>

              {/* Duration */}
              {video.duration && (
                <div className="absolute top-2 right-2">
                  <span className="bg-black/50 text-white px-2 py-1 rounded text-xs font-medium">
                    {video.duration}
                  </span>
                </div>
              )}

              {/* Caption */}
              {video.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <p className="text-white text-sm font-medium truncate">
                    {video.caption}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          {images.length > 0 && `${images.length} image${images.length !== 1 ? 's' : ''}`}
          {images.length > 0 && videos.length > 0 && ' • '}
          {videos.length > 0 && `${videos.length} video${videos.length !== 1 ? 's' : ''}`}
        </div>
      </div>

      {/* Modal */}
      <Modal />
    </>
  )
}