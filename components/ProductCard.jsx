import Link from 'next/link';
import { useSession } from 'next-auth/react';

export default function ProductCard({ product }) {
  const { data: session } = useSession();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!session) {
      alert('Please sign in to add items to cart.');
      return;
    }
    const res = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: product.id, quantity: 1 }),
    });
    if (res.ok) alert('Added to cart!');
  };

  return (
    <div
      data-testid={`product-card-${product.id}`}
      className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition bg-white"
    >
      <Link href={`/products/${product.id}`}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
          <p className="text-blue-600 font-bold mt-1">${product.price.toFixed(2)}</p>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <button
          data-testid={`add-to-cart-button-${product.id}`}
          onClick={handleAddToCart}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}