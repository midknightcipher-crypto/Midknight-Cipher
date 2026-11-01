'use client';

import { useState } from 'react';
import { newsletterApi } from '@/lib/api/newsletter';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await newsletterApi.subscribe(email);
      setMessage('Successfully subscribed!');
      setEmail('');
    } catch (error) {
      setMessage('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="bg-black text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-300 mb-8 max-w-md mx-auto">
          Subscribe to our newsletter for exclusive offers, new arrivals, and style tips.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded text-black"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 disabled:opacity-50"
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
        {message && (
          <p className="mt-4 text-sm">{message}</p>
        )}
      </div>
    </div>
  );
}
