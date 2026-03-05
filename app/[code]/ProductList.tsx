'use client';

import { useState, useEffect } from 'react';

export default function ProductList({
  products,
  quantities: parentQuantities,
}: {
  products: any[];
  quantities: number[];
}) {
  const [localQuantities, setLocalQuantities] = useState<number[]>(parentQuantities);

  useEffect(() => {
    setLocalQuantities(parentQuantities);
  }, [parentQuantities]);

  const total = products.reduce((sum, product, index) => {
    return sum + (product.price || 0) * (localQuantities[index] || 1);
  }, 0);

  const handleQuantityChange = (index: number, value: string) => {
    const newQty = Math.max(1, parseInt(value) || 1);
    const newQuantities = [...localQuantities];
    newQuantities[index] = newQty;
    setLocalQuantities(newQuantities);
  };

  return (
    <div>
      {products.map((product: any, index: number) => (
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
              value={localQuantities[index]}
              onChange={(e) => handleQuantityChange(index, e.target.value)}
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
  );
}