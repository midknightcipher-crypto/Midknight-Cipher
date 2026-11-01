'use client';

import { useState } from 'react';
import { adminReviewApi, ProductReview } from '@/lib/api/reviews';
import { Button } from '@/components/ui/button';
import { Check, X, Trash2, Star } from 'lucide-react';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');

  const handleApprove = async (reviewId: string) => {
    const updated = await adminReviewApi.approve(reviewId);
    setReviews(reviews.map((r) => (r.id === reviewId ? updated : r)));
  };

  const handleReject = async (reviewId: string) => {
    const updated = await adminReviewApi.reject(reviewId);
    setReviews(reviews.map((r) => (r.id === reviewId ? updated : r)));
  };

  const handleDelete = async (reviewId: string) => {
    await adminReviewApi.delete(reviewId);
    setReviews(reviews.filter((r) => r.id !== reviewId));
  };

  const filteredReviews = reviews.filter((review) => {
    if (filter === 'pending') return !review.is_approved;
    if (filter === 'approved') return review.is_approved;
    return true;
  });

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Product Reviews</h1>
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'pending' ? 'default' : 'outline'}
            onClick={() => setFilter('pending')}
          >
            Pending
          </Button>
          <Button
            variant={filter === 'approved' ? 'default' : 'outline'}
            onClick={() => setFilter('approved')}
          >
            Approved
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  {review.is_verified_purchase && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Verified Purchase
                    </span>
                  )}
                </div>
                {review.title && <h3 className="font-semibold">{review.title}</h3>}
                <p className="text-gray-600 mt-1">{review.comment}</p>
                <p className="text-sm text-gray-400 mt-2">
                  Product ID: {review.product_id} | {new Date(review.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                {!review.is_approved && (
                  <Button size="sm" onClick={() => handleApprove(review.id)}>
                    <Check className="w-4 h-4" />
                  </Button>
                )}
                <Button size="sm" variant="outline" onClick={() => handleReject(review.id)}>
                  <X className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleDelete(review.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 rounded text-xs ${review.is_approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {review.is_approved ? 'Approved' : 'Pending'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-center py-12 text-gray-500">No reviews found</div>
      )}
    </div>
  );
}
