import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../data/storeDefaults';

interface CartDrawerProps {
  onCheckout: () => void;
}

export function CartDrawer({ onCheckout }: CartDrawerProps) {
  const { cart, cartSubtotal, isCartOpen, setIsCartOpen, updateCartQty, removeFromCart } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />
      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 border-l border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#004A99]" />
            <h2 className="font-display text-base font-bold text-slate-900">Shopping Cart</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-slate-300 mb-3 stroke-1.5" />
              <p className="font-display font-semibold text-slate-900 mb-1">Your cart is empty</p>
              <p className="text-sm text-slate-500 max-w-xs">
                Browse genuine Haier Thermocool appliances and add items to begin checkout.
              </p>
            </div>
          ) : (
            cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3.5 pb-4 border-b border-slate-100 last:border-0"
              >
                <img
                  src={product.images[0] || '/migrated/brand/logo-dark.png'}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 object-contain bg-white border border-slate-200 rounded-lg p-1.5 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 line-clamp-2 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{product.category}</p>
                  <p className="text-sm font-bold text-slate-900 tabular-nums mt-1">
                    {formatNaira(product.price)}
                  </p>
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="inline-flex items-center border border-slate-200 rounded-lg">
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, quantity - 1)}
                        className="p-1.5 text-slate-600 hover:text-slate-900"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold tabular-nums">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, quantity + 1)}
                        className="p-1.5 text-slate-600 hover:text-slate-900"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="p-1.5 text-slate-400 hover:text-[#004A99]"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="text-lg font-bold text-slate-900 tabular-nums">
                {formatNaira(cartSubtotal)}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Paystack, Direct Bank Transfer, Credably BNPL & PaySmallSmall (30% deposit) available at checkout.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                onCheckout();
              }}
              className="w-full py-3 px-5 bg-[#004A99] text-white text-sm font-semibold rounded-xl hover:bg-[#003875] transition-colors flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
