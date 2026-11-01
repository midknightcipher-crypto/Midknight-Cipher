'use client'

import { useState } from 'react'
import { ProductImage } from '@/types'
import { ImagePlaceholder } from '@/components/ui/image-placeholder'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ProductGalleryProps {
  images: ProductImage[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  if (images.length === 0) {
    return (
      <div className="aspect-square">
        <ImagePlaceholder width={800} height={800} text={productName} />
      </div>
    )
  }

  const handlePrevious = () => {
    setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <>
      <div className="space-y-6">
        {/* Main Image */}
        <div className="relative aspect-square overflow-hidden bg-muted rounded-lg group">
          <img
            src={images[selectedImage].imageUrl}
            alt={images[selectedImage].altText}
            className="w-full h-full object-cover cursor-zoom-in transition-transform duration-700 group-hover:scale-105"
            onClick={() => setIsFullscreen(true)}
          />

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-background/90 backdrop-blur-md rounded-full hover:bg-background transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-background/90 backdrop-blur-md rounded-full hover:bg-background transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Zoom Indicator */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute bottom-4 right-4 p-3 bg-background/90 backdrop-blur-md rounded-full hover:bg-background transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
            aria-label="Zoom"
          >
            <ZoomIn className="h-5 w-5" />
          </button>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(index)}
                className={`relative flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
                  index === selectedImage ? 'border-accent scale-105' : 'border-border hover:border-accent'
                }`}
                aria-label={`View image ${index + 1}`}
              >
                <img
                  src={image.imageUrl}
                  alt={image.altText}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-[fadeIn_0.2s_ease-out]">
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-6 right-6 p-3 text-white hover:text-gray-300 transition-all duration-300 hover:scale-110 bg-black/50 rounded-full"
            aria-label="Close fullscreen"
          >
            <X className="h-6 w-6" />
          </button>

          <img
            src={images[selectedImage].imageUrl}
            alt={images[selectedImage].altText}
            className="max-w-full max-h-full object-contain"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevious}
                className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all duration-300 hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all duration-300 hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
