import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewsApi, ProductReview, ReviewCreate } from '@/lib/api/reviews';

export const useProductReviews = (productId: string) => {
  return useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => reviewsApi.listByProduct(productId),
    enabled: !!productId,
  });
};

export const useCreateReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ReviewCreate) => reviewsApi.create(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reviews', variables.product_id] });
    },
  });
};
