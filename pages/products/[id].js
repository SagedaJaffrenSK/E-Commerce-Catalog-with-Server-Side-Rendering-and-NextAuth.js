import prisma from '../../lib/prisma';
import Layout from '../../components/Layout';
import { useSession } from 'next-auth/react';

export default function ProductDetail({ product }) {
  const { data: session } = useSession();

  const handleAddToCart = async () => {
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
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row gap-10">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full md:w-1/2 rounded-xl object-cover"
          />
          <div className="flex flex-col justify-center gap-4">
            <h1 data-testid="product-name" className="text-3xl font-bold text-gray-800">
              {product.name}
            </h1>
            <p data-testid="product-price" className="text-2xl text-blue-600 font-semibold">
              ${product.price.toFixed(2)}
            </p>
            <p data-testid="product-description" className="text-gray-600">
              {product.description}
            </p>
            <button
              data-testid="add-to-cart-button"
              onClick={handleAddToCart}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition w-fit"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;

  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    return { notFound: true };
  }

  return {
  props: {
    product: JSON.parse(JSON.stringify(product)),
  },
};
}