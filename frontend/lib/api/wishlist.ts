import axios from '@/lib/api/client';

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  updated_at: string;
}

export const wishlistApi = {
  list: async () => {
    const response = await axios.get<WishlistItem[]>('/api/v1/wishlist/');
    return response.data;
  },

  add: async (productId: string) => {
    const response = await axios.post<{ message: string }>(`/api/v1/wishlist/${productId}`);
    return response.data;
  },

  remove: async (productId: string) => {
    const response = await axios.delete<{ message: string }>(`/api/v1/wishlist/${productId}`);
    return response.data;
  },
};
