import { notFound } from 'next/navigation';
import constants from '../../constants';
import CheckoutForm from './CheckoutForm';

export default async function CheckoutPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;

  if (!code) {
    notFound();
  }

  let data;
  try {
    const res = await fetch(`${constants.endpoint}/links/${code}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      notFound();
    }

    data = await res.json();
  } catch (error) {
    console.error('Failed to fetch checkout data:', error);
    notFound();
  }

  const { user, products } = data;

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
          <CheckoutForm code={code} products={products} />
        </div>
      </div>
    </div>
  );
}