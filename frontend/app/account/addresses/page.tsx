'use client';

import { useAddresses, useCreateAddress, useUpdateAddress, useDeleteAddress } from '@/hooks/use-addresses';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trash2, Edit, Plus } from 'lucide-react';
import { brand } from '@/config/brand';

export default function AddressesPage() {
  const { data: addresses, isLoading } = useAddresses();
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAddress();
  const deleteAddress = useDeleteAddress();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'India',
    is_default: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await updateAddress.mutateAsync({ id: editingId, data: formData });
      setEditingId(null);
    } else {
      await createAddress.mutateAsync(formData);
    }
    setShowForm(false);
    setFormData({
      full_name: '',
      phone: '',
      address_line1: '',
      address_line2: '',
      city: '',
      state: '',
      postal_code: '',
      country: 'India',
      is_default: false,
    });
  };

  const handleEdit = (address: any) => {
    setEditingId(address.id);
    setFormData(address);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this address?')) {
      await deleteAddress.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-12">Loading...</div>;
  }

  return (
    <div className="container-custom py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Addresses</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Address
        </Button>
      </div>

      {showForm && (
        <div className="bg-card border border-border p-6 rounded-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Address' : 'New Address'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                className="border border-border bg-background p-2 rounded focus:outline-none focus:border-accent"
                required
              />
              <input
                type="text"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="border border-border bg-background p-2 rounded focus:outline-none focus:border-accent"
                required
              />
              <input
                type="text"
                placeholder="Address Line 1"
                value={formData.address_line1}
                onChange={(e) => setFormData({ ...formData, address_line1: e.target.value })}
                className="border border-border bg-background p-2 rounded focus:outline-none focus:border-accent"
                required
              />
              <input
                type="text"
                placeholder="Address Line 2"
                value={formData.address_line2}
                onChange={(e) => setFormData({ ...formData, address_line2: e.target.value })}
                className="border border-border bg-background p-2 rounded focus:outline-none focus:border-accent"
              />
              <input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="border border-border bg-background p-2 rounded focus:outline-none focus:border-accent"
                required
              />
              <input
                type="text"
                placeholder="State"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="border border-border bg-background p-2 rounded focus:outline-none focus:border-accent"
                required
              />
              <input
                type="text"
                placeholder="Postal Code"
                value={formData.postal_code}
                onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
                className="border border-border bg-background p-2 rounded focus:outline-none focus:border-accent"
                required
              />
              <input
                type="text"
                placeholder="Country"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="border border-border bg-background p-2 rounded focus:outline-none focus:border-accent"
              />
            </div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.is_default}
                onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
                className="mr-2"
              />
              Set as default address
            </label>
            <div className="flex gap-2">
              <Button type="submit">
                {editingId ? 'Update' : 'Save'} Address
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {addresses?.map((address) => (
          <div
            key={address.id}
            className={`p-6 rounded-lg border ${
              address.is_default ? 'border-2 border-accent bg-accent/10' : 'border-border bg-card'
            }`}
          >
            {address.is_default && (
              <span className="text-sm text-accent font-semibold mb-2 block">
                Default Address
              </span>
            )}
            <p className="font-semibold">{address.full_name}</p>
            <p className="text-muted-foreground">{address.phone}</p>
            <p className="mt-2">{address.address_line1}</p>
            {address.address_line2 && <p>{address.address_line2}</p>}
            <p>
              {address.city}, {address.state} - {address.postal_code}
            </p>
            <p className="text-muted-foreground">{address.country}</p>
            <div className="flex gap-2 mt-4">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleEdit(address)}
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleDelete(address.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
