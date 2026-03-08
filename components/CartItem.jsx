import { useState } from 'react';

export default function CartItem({ item, onRemove, onQuantityChange }) {
  const [quantity, setQuantity] = useState(item.quantity);
  const [loading, setLoading] = useState(false);

  const handleQuantityChange = async (newQty) => {
    if (newQty < 1) return;
    setLoading(true);
    setQuantity(newQty);
    await onQuantityChange(item.product.id, newQty);
    setLoading(false);
  };

  return (
    <div
      data-testid={`cart-item-${item.product.id}`}
      className="flex items-center justify-between border rounded-lg p-4 bg-white shadow-sm"
    >
      <div className="flex items-center gap-4">
        <img
          src={item.product.imageUrl}
          alt={item.product.name}
          className="w-16 h-16 object-cover rounded"
        />
        <div>
          <p className="font-semibold text-gray-800">{item.product.name}</p>
          <p className="text-blue-600">${item.product.price.toFixed(2)}</p>
          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={loading || quantity <= 1}
              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 font-bold text-lg disabled:opacity-40"
            >
              −
            </button>
            <input
              type="number"
              value={quantity}
              min={1}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
              data-testid={`quantity-input-${item.product.id}`}
              className="w-14 border rounded px-2 py-1 text-center"
              disabled={loading}
            />
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={loading}
              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 font-bold text-lg disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <p className="font-bold text-gray-700">
          ${(item.product.price * quantity).toFixed(2)}
        </p>
        <button
          data-testid={`remove-item-button-${item.product.id}`}
          onClick={() => onRemove(item.product.id)}
          className="text-red-500 hover:text-red-700 font-semibold text-sm"
        >
          Remove
        </button>
      </div>
    </div>
  );
}