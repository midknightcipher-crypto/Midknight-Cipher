import axios from '@/lib/api/client';

export interface Address {
  id: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface AddressCreate {
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country?: string;
  is_default?: boolean;
}

export const addressApi = {
  list: async () => {
    const response = await axios.get<Address[]>('/api/v1/addresses/');
    return response.data;
  },

  create: async (data: AddressCreate) => {
    const response = await axios.post<Address>('/api/v1/addresses/', data);
    return response.data;
  },

  update: async (id: string, data: Partial<AddressCreate>) => {
    const response = await axios.put<Address>(`/api/v1/addresses/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await axios.delete(`/api/v1/addresses/${id}`);
    return response.data;
  },
};
