import React, { useState } from 'react'
import Header from './components/Header'
import Menu from './components/Menu'
import CartDrawer from './components/Cart'
import Location from './components/Location'
import CouponSection from './components/CouponSection'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export type Product = {
  id: string;
  name: string;
  price: number;
  img?: string;
};

function App() {
  const [cartItems, setCartItems] = useState<Array<{product: Product, qty: number}>>([]);
  const [coupon, setCoupon] = useState<string | null>(null);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const found = prev.find(p => p.product.id === product.id);
      if (found) {
        return prev.map(p => p.product.id === product.id ? {...p, qty: p.qty + 1} : p);
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCartItems(prev => prev.flatMap(p => {
      if (p.product.id !== productId) return [p];
      const nextQty = p.qty + delta;
      if (nextQty <= 0) return [];
      return [{...p, qty: nextQty}];
    }));
  };

  const clearCart = () => { setCartItems([]); setCoupon(null); };

  const applyCoupon = (code: string) => {
    if (code.toUpperCase() === 'BIGGORDO10') {
      setCoupon('BIGGORDO10');
      return true;
    }
    setCoupon(null);
    return false;
  };

  return (
    <div className="app-bg">
      <Header cartCount={cartItems.reduce((s,i)=>s+i.qty,0)} />
      <main>
        <Menu onAdd={addToCart} />
        <CouponSection applyCoupon={applyCoupon} />
        <Location />
      </main>

      <CartDrawer items={{cartItems}} updateQty={updateQty} clearCart={clearCart} coupon={coupon} />
      <WhatsAppButton items={{cartItems}} coupon={coupon} phone="+5511951149310" clearCart={clearCart} />
      <Footer />
    </div>
  )
}

export default App
