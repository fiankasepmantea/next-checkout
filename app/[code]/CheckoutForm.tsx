'use client';

import constants from '@/constants';
import { useState, useMemo } from 'react';

// declare var Stripe
interface Product {
  id: number;
  title?: string;
  name?: string;
  price: number;
  description?: string;
}

function ProductList({ products, quantities, onQuantityChange }: {
  products: Product[];
  quantities: number[];
  onQuantityChange: (index: number, value: string) => void;
}) {
  const total = products.reduce((sum, product, index) => {
    return sum + (product.price || 0) * (quantities[index] || 1);
  }, 0);

  return (
    <div className="col-md-4">
      <h5 className="text-primary mb-3">Products</h5>
      <div className="card">
        <div className="card-body p-0">
          {products.map((product: Product, index: number) => (
            <div
              key={index}
              className="p-3 border-bottom"
              style={{ backgroundColor: 'white' }}
            >
              <div className="d-flex justify-content-between">
                <strong>{product.title || product.name}</strong>
                <span>${(product.price || 0).toFixed(2)}</span>
              </div>

              <small className="text-muted d-block mt-1">
                {product.description || 'Brief description'}
              </small>

              <hr className="my-2" />

              <div className="d-flex justify-content-between align-items-center mt-2">
                <label className="mb-0">Quantity</label>
                <input
                  type="number"
                  className="form-control form-control-sm text-end"
                  min="1"
                  value={quantities[index]}
                  onChange={(e) => onQuantityChange(index, e.target.value)}
                  style={{ width: '70px' }}
                />
              </div>

              <hr className="my-2" />
            </div>
          ))}

          <div className="p-3 d-flex justify-content-between">
            <strong>Total (USD)</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutForm({
  code,
  products: initialProducts,
}: {
  code: string;
  products: Product[];
}) {
  const products = useMemo(() => JSON.parse(JSON.stringify(initialProducts)), [initialProducts]);
  const [quantities, setQuantities] = useState<number[]>(Array(products.length).fill(1));

  const handleQuantityChange = (index: number, value: string) => {
    const newQty = Math.max(1, parseInt(value) || 1);
    const newQuantities = [...quantities];
    newQuantities[index] = newQty;
    setQuantities(newQuantities);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const first_name = formData.get('first_name') as string;
    const last_name = formData.get('last_name') as string;
    const email = formData.get('email') as string;
    const address = formData.get('address') as string;
    const country = formData.get('country') as string;
    const city = formData.get('city') as string;
    const zip = formData.get('zip') as string;

    const payload = {
      code,
      first_name,
      last_name,
      email,
      address,
      country,
      city,
      zip,
      products: products.map((p: Product, i: number) => ({
        product_id: p.id,
        quantity: quantities[i] || 1,
      })),
    };

    try {
      const res = await fetch('http://localhost:8000/api/checkout/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        const transactionId = data.transaction_id;

        if (transactionId) {
          const successUrl = `/${code}/success?source=${encodeURIComponent(transactionId)}`;
          console.log('➡️ Redirecting to:', successUrl);
          window.location.href = successUrl;
        } else {
          console.error('❌ No transaction_id in response:', data);
          alert('Order created but no transaction ID received. Please contact support.');
        }
      } else {
        const errorData = await res.json().catch(() => ({}));
        const errorMessage = errorData.message || 'Unknown error';
        console.error('❌ Checkout failed:', errorMessage);
        alert(`Checkout failed: ${errorMessage}`);
      }
    } catch (err) {
      console.error('💥 Network error:', err);
      alert('Network error. Please check your connection and try again.');
    }
  };

  return (
    <div className="row g-4">
      <div className="col-md-8">
        <h5 className="mb-3">Personal Info</h5>
        <form onSubmit={handleSubmit}>
          <input type="hidden" name="code" value={code} />

          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="firstName" className="form-label">First name</label>
              <input
                type="text"
                className="form-control"
                id="firstName"
                name="first_name"
                placeholder="First Name"
                required
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="lastName" className="form-label">Last name</label>
              <input
                type="text"
                className="form-control"
                id="lastName"
                name="last_name"
                placeholder="Last Name"
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="address" className="form-label">Address</label>
            <input
              type="text"
              className="form-control"
              id="address"
              name="address"
              placeholder="1234 Main St"
              required
            />
          </div>

          <div className="row mb-3">
            <div className="col-md-4">
              <label htmlFor="country" className="form-label">Country</label>
              <select className="form-select" id="country" name="country" required>
                <option value="">Country</option>
                <option>United States</option>
                <option>Canada</option>
                <option>Indonesia</option>
              </select>
            </div>
            <div className="col-md-4">
              <label htmlFor="city" className="form-label">City</label>
              <input
                type="text"
                className="form-control"
                id="city"
                name="city"
                placeholder="City"
                required
              />
            </div>
            <div className="col-md-4">
              <label htmlFor="zip" className="form-label">Zip</label>
              <input
                type="text"
                className="form-control"
                id="zip"
                name="zip"
                placeholder="Zip"
                required
              />
            </div>
          </div>

          <hr className="my-4" />

          <button type="submit" className="btn btn-primary w-100">
            Checkout
          </button>
        </form>
      </div>

      <ProductList
        products={products}
        quantities={quantities}
        onQuantityChange={handleQuantityChange}
      />
    </div>
  );
}