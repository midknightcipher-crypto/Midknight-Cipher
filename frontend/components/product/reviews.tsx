'use client'

import { useState } from 'react'
import { Star, ThumbsUp, Camera, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Review, ReviewSummary } from '@/types'

interface ReviewsProps {
  productId: string
  reviews: Review[]
  summary?: ReviewSummary
}

export function Reviews({ productId, reviews, summary }: ReviewsProps) {
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<string[]>([])

  const averageRating = summary?.averageRating || 0
  const totalReviews = summary?.totalReviews || reviews.length

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newImages: string[] = []
      Array.from(files).forEach((file) => {
        const reader = new FileReader()
        reader.onloadend = () => {
          newImages.push(reader.result as string)
          if (newImages.length === files.length) {
            setUploadedImages([...uploadedImages, ...newImages])
          }
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const removeUploadedImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index))
  }

  const renderStars = (rating: number, size = 'sm') => {
    const starSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${star <= rating ? 'fill-accent text-accent' : 'text-muted-foreground'}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Review Summary */}
      <div className="flex flex-col md:flex-row gap-8">
        <div className="text-center md:text-left">
          <div className="text-4xl font-bold mb-2">{averageRating.toFixed(1)}</div>
          <div className="flex justify-center md:justify-start mb-2">
            {renderStars(averageRating, 'lg')}
          </div>
          <p className="text-sm text-muted-foreground">{totalReviews} reviews</p>
        </div>

        {summary && (
          <div className="flex-1 space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = summary.ratingDistribution[rating as keyof typeof summary.ratingDistribution] || 0
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0
              return (
                <div key={rating} className="flex items-center gap-2">
                  <span className="text-sm w-3">{rating}</span>
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8 text-right">{count}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Write Review Button */}
      <Button onClick={() => setShowReviewForm(!showReviewForm)} variant="outline">
        Write a Review
      </Button>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-card border border-border rounded-sm p-6 space-y-4">
          <h3 className="font-semibold">Write a Review</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    className="p-1 hover:text-accent transition-colors"
                    aria-label={`Rate ${rating} stars`}
                  >
                    <Star className="h-6 w-6" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Title (Optional)</label>
              <Input placeholder="Summarize your review" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Review</label>
              <textarea
                className="w-full min-h-[120px] px-3 py-2 border border-input rounded-sm text-sm"
                placeholder="Share your experience with this product"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Add Photos (Optional)</label>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 px-4 py-2 border rounded cursor-pointer hover:bg-accent/10">
                    <Camera className="h-4 w-4" />
                    Upload Photos
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <span className="text-sm text-muted-foreground">JPG, PNG up to 5MB</span>
                </div>
                {uploadedImages.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image}
                          alt={`Upload ${index + 1}`}
                          className="w-20 h-20 object-cover rounded-sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeUploadedImage(index)}
                          className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 hover:bg-destructive/90"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <Button>Submit Review</Button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No reviews yet. Be the first to review this product!
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="border-b border-border pb-6 last:border-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium">{review.userName || 'Customer'}</p>
                    {review.isVerifiedPurchase && (
                      <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-sm">
                        VERIFIED PURCHASE
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {renderStars(review.rating)}
                    <span className="text-sm text-muted-foreground">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              {review.title && (
                <h4 className="font-medium mb-1">{review.title}</h4>
              )}
              <p className="text-sm text-muted-foreground mb-4">{review.content}</p>

              {review.images && review.images.length > 0 && (
                <div className="flex gap-2 mb-4 flex-wrap">
                  {review.images.map((image) => (
                    <img
                      key={image.id}
                      src={image.imageUrl}
                      alt={image.altText}
                      className="w-20 h-20 object-cover rounded-sm"
                    />
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                  <ThumbsUp className="h-4 w-4" />
                  Helpful ({review.helpfulCount})
                </button>
                <button className="text-sm text-muted-foreground hover:text-foreground">
                  Report
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
