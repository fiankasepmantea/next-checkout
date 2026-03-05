'use client';

import { useSearchParams } from 'next/navigation';
import constants from '../constants';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Home() {
  const searchParams = useSearchParams();
  const code = searchParams.get('code');

  const [user, setUser] = useState<{ first_name?: string; last_name?: string } | null>(null);
  const [products, setProducts] = useState<Array<{ name: string; price: number }>>([]);

  useEffect(() => {
    if (code) {
      const fetchData = async () => {
        try {
          const { data } = await axios.get(`${constants.endpoint}/links/${code}`);
          console.log('data:', data);
          setUser(data.user || null);
          setProducts(data.products || []);
        } catch (error) {
          console.error('Failed to fetch data:', error);
        }
      };

      fetchData();
    }
  }, [code]);

  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <h1 className="mb-2">Welcome</h1>
        <p className="text-muted">
          {user?.first_name && user?.last_name
            ? `${user.first_name} ${user.last_name} has invited you to buy these products!`
            : 'has invited you to buy these products!'}
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-8">
          <h5 className="mb-3">Personal Info</h5>

          <form>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="firstName" className="form-label">First name</label>
                <input
                  type="text"
                  className="form-control"
                  id="firstName"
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
                placeholder="1234 Main St"
                required
              />
            </div>

            <div className="row mb-3">
              <div className="col-md-4">
                <label htmlFor="country" className="form-label">Country</label>
                <select className="form-select" id="country" required>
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

        <div className="col-md-4">
          <h5 className="text-primary mb-3">Products</h5>
          <div className="card">
            <div className="card-body">
              {products.length > 0 ? (
                products.map((product, index) => (
                  <div key={index} className="d-flex justify-content-between mb-2">
                    <div>
                      <strong>{product.name}</strong>
                      <br />
                      <small className="text-muted">Brief description</small>
                    </div>
                    <span>${product.price}</span>
                  </div>
                ))
              ) : (
                <div className="d-flex justify-content-between mb-2">
                  <div>
                    <strong>Product name</strong>
                    <br />
                    <small className="text-muted">Brief description</small>
                  </div>
                  <span>$12</span>
                </div>
              )}
              <hr />
              <div className="d-flex justify-content-between">
                <strong>Total (USD)</strong>
                <strong>${products.reduce((sum, p) => sum + p.price, 0) || 20}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}