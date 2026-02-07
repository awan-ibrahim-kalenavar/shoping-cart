import { useState, useEffect } from 'react';
import { ShoppingCart, History, CreditCard, Plus, Loader2 } from 'lucide-react';
import { items as itemsApi, carts, orders } from '../api';
import toast from 'react-hot-toast';

export default function ItemList() {
  const [itemList, setItemList] = useState([]);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const fetchItems = async () => {
    try {
      const { data } = await itemsApi.list();
      setItemList(data);
    } catch (err) {
      toast.error('Failed to load items');
    } finally {
      setLoading(false);
    }
  };

  const fetchCart = async () => {
    try {
      const { data } = await carts.list();
      setCart(Array.isArray(data) && data.length ? data[0] : null);
    } catch (_) {
      setCart(null);
    }
  };

  useEffect(() => {
    fetchItems();
    fetchCart();
  }, []);

  const handleAddToCart = async (itemId) => {
    setAddingId(itemId);
    try {
      await carts.addItems([itemId]);
      await fetchCart();
      toast.success('Added to cart');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add to cart');
    } finally {
      setAddingId(null);
    }
  };

  const handleShowCart = async () => {
    try {
      const { data } = await carts.list();
      const cartData = Array.isArray(data) && data.length ? data[0] : null;
      if (!cartData || !cartData.items?.length) {
        toast('Your cart is empty', { icon: '🛒' });
        return;
      }
      const lines = cartData.items.map(
        (i, idx) => `Cart ID: ${cartData._id} — Item ${idx + 1}: ${i.item?.name || i.item} (${i.item?._id || i.item})`
      );
      toast(
        (t) => (
          <div className="text-left max-h-64 overflow-y-auto">
            <p className="font-semibold mb-2">Cart items</p>
            <pre className="text-xs whitespace-pre-wrap">{lines.join('\n')}</pre>
          </div>
        ),
        { duration: 6000 }
      );
    } catch (_) {
      toast.error('Failed to load cart');
    }
  };

  const handleShowOrderHistory = async () => {
    try {
      const { data } = await orders.list();
      if (!data?.length) {
        toast('No orders yet', { icon: '📦' });
        return;
      }
      const ids = data.map((o) => o._id).join(', ');
      toast(
        (t) => (
          <div className="text-left">
            <p className="font-semibold mb-2">Order IDs</p>
            <p className="text-sm break-all">{ids}</p>
          </div>
        ),
        { duration: 5000 }
      );
    } catch (_) {
      toast.error('Failed to load orders');
    }
  };

  const handleCheckout = async () => {
    try {
      const { data: cartList } = await carts.list();
      const currentCart = Array.isArray(cartList) && cartList.length ? cartList[0] : null;
      if (!currentCart || !currentCart.items?.length) {
        toast.error('Your cart is empty. Add items first.');
        return;
      }
      setCheckoutLoading(true);
      await orders.create(currentCart._id);
      await fetchCart();
      toast.success('Order successful!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Checkout failed');
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-brand-500" />
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-display font-bold text-surface-900">Items</h1>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={handleShowCart} className="btn-secondary gap-2 text-sm">
            <ShoppingCart className="h-4 w-4" />
            Cart
          </button>
          <button onClick={handleShowOrderHistory} className="btn-secondary gap-2 text-sm">
            <History className="h-4 w-4" />
            Order History
          </button>
          <button
            onClick={handleCheckout}
            disabled={checkoutLoading || !cart?.items?.length}
            className="btn-primary gap-2 text-sm disabled:opacity-50 disabled:pointer-events-none"
          >
            {checkoutLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CreditCard className="h-4 w-4" />
            )}
            Checkout
          </button>
        </div>
      </div>

      {itemList.length === 0 ? (
        <div className="card p-12 text-center text-surface-600">
          <p>No items available. Add some from the backend to get started.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {itemList.map((item) => (
            <li
              key={item._id}
              className="card overflow-hidden animate-slide-up cursor-pointer transition-transform hover:scale-[1.02]"
              onClick={() => handleAddToCart(item._id)}
            >
              <div className="aspect-square bg-surface-100 flex items-center justify-center p-4">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-brand-100 text-brand-500">
                    <Plus className="h-12 w-12" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h2 className="font-semibold text-surface-900">{item.name}</h2>
                {item.description && (
                  <p className="mt-1 text-sm text-surface-600 line-clamp-2">{item.description}</p>
                )}
                <p className="mt-2 font-medium text-brand-600">
                  ${typeof item.price === 'number' ? item.price.toFixed(2) : item.price}
                </p>
                <button
                  type="button"
                  disabled={addingId === item._id}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 py-2.5 text-sm font-medium text-white transition hover:bg-brand-600 disabled:opacity-70"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(item._id);
                  }}
                >
                  {addingId === item._id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  Add to cart
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
