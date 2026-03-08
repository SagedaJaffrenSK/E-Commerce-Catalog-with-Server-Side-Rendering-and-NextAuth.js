import { useSession } from 'next-auth/react';
import useSWR from 'swr';
import Layout from '../components/Layout';
import CartItem from '../components/CartItem';

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function CartPage() {
  const { data: session } = useSession();
  const { data: cart, mutate } = useSWR(session ? '/api/cart' : null, fetcher);

  const removeItem = async (productId) => {
    await fetch('/api/cart', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
    });
    mutate();
  };

  const updateQuantity = async (productId, quantity) => {
    await fetch('/api/cart', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    mutate();
  };

  const total = cart?.items?.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  ) || 0;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Your Cart</h1>

        {!cart || cart.items?.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <>
            <div className="flex flex-col gap-4">
              {cart.items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={removeItem}
                  onQuantityChange={updateQuantity}
                />
              ))}
            </div>
            <div className="mt-8 text-right border-t pt-4">
              <p data-testid="cart-total" className="text-2xl font-bold text-gray-800">
                Total: ${total.toFixed(2)}
              </p>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}