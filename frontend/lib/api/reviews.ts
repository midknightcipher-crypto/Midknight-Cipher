import axios from '@/lib/api/client';

export interface ProductReview {
  id: string;
  user_id: string;
  product_id: string;
  rating: number;
  title?: string;
  comment?: string;
  is_verified_purchase: boolean;
  is_approved: boolean;
  images?: string[];
  created_at: string;
  updated_at: string;
}

export interface ReviewCreate {
  product_id: string;
  rating: number;
  title?: string;
  comment?: string;
  images?: string[];
}

export const reviewsApi = {
  listByProduct: async (productId: string) => {
    const response = await axios.get<ProductReview[]>(`/api/v1/reviews/products/${productId}`);
    return response.data;
  },

  create: async (data: ReviewCreate) => {
    const response = await axios.post<ProductReview>('/api/v1/reviews/', data);
    return response.data;
  },
};
