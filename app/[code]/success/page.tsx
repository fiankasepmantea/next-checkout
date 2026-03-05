'use client';

import axios from 'axios';
import constants from '@/constants';
import { useEffect } from 'react';

export default function SuccessPage({ params }: { params: { code: string } }) {
  useEffect(() => {
    // ✅ Pastikan hanya jalan di client
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const source = searchParams.get('source');

      if (!source) {
        console.warn('No source found in URL');
        return;
      }

      const confirmOrder = async () => {
        try {
          await axios.post(
            `${constants.endpoint}/orders/confirm`,
            { source },
            { headers: { 'Content-Type': 'application/json' } }
          );
          console.log('✅ Order confirmed successfully');
        } catch (error: any) {
          console.error('❌ Failed to confirm order:', error.response?.data || error.message);
        }
      };

      confirmOrder();
    }
  }, []);

  return (
    <div className="container py-5 text-center">
      <h2 className="mb-3">🎉 Success!</h2>
      <p className="lead mb-4">Your order has been placed successfully.</p>
      <a href="/" className="btn btn-primary">Back to Home</a>
    </div>
  );
}