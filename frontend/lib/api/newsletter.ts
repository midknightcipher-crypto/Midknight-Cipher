import axios from '@/lib/api/client';

export const newsletterApi = {
  subscribe: async (email: string) => {
    const response = await axios.post<{ message: string }>('/api/v1/newsletter/subscribe', { email });
    return response.data;
  },

  unsubscribe: async (email: string) => {
    const response = await axios.post<{ message: string }>('/api/v1/newsletter/unsubscribe', { email });
    return response.data;
  },
};
