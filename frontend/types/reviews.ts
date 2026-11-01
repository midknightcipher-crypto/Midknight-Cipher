// Review-related type definitions

export interface Review {
  id: string
  productId: string
  userId?: string
  orderItemId?: string
  rating: number
  title?: string
  content: string
  isVerifiedPurchase: boolean
  isApproved: boolean
  helpfulCount: number
  userName?: string
  userAvatar?: string
  images?: ReviewImage[]
  createdAt: string
  updatedAt: string
}

export interface ReviewImage {
  id: string
  reviewId: string
  imageUrl: string
  altText?: string
  sortOrder: number
}

export interface ReviewSummary {
  productId: string
  averageRating: number
  totalReviews: number
  ratingDistribution: {
    5: number
    4: number
    3: number
    2: number
    1: number
  }
}

export interface CreateReviewRequest {
  productId: string
  orderItemId?: string
  rating: number
  title?: string
  content: string
  images?: File[]
}

export interface HelpfulReviewRequest {
  reviewId: string
  isHelpful: boolean
}
