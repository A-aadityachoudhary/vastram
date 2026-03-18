import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div style={{ background: '#FFF8ED', minHeight: '100vh' }} className="flex flex-col items-center justify-center py-20">
        <div className="text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto mb-6" style={{ color: '#D4C4A0' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h2 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '2rem', marginBottom: '0.75rem' }}>Your cart is empty</h2>
          <p style={{ color: '#888', fontFamily: '"Lato"', marginBottom: '2rem' }}>Discover our collections and add something beautiful.</p>
          <Link to="/products" className="btn-gold px-8 py-3.5 rounded-full text-sm uppercase tracking-widest font-semibold inline-block"
            style={{ fontFamily: '"Lato"' }}>Browse Collections</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#FFF8ED', minHeight: '100vh' }} className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 600, marginBottom: '2rem' }}>
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => {
              const imageUrl = item.image
                ? (item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`)
                : `https://via.placeholder.com/120x140/F5EDD8/C8A96E?text=${encodeURIComponent(item.title)}`;
              return (
                <div key={item._id} className="flex gap-4 rounded-2xl p-5 items-center"
                  style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
                  <img src={imageUrl} alt={item.title} className="w-20 h-24 object-cover rounded-xl flex-shrink-0"
                    onError={e => { e.target.src = 'https://via.placeholder.com/120x140/F5EDD8/C8A96E?text=Vastram'; }} />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs uppercase tracking-widest" style={{ color: '#9A7B2E', fontFamily: '"Lato"' }}>{item.category}</span>
                    <h3 className="font-medium truncate mt-0.5" style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1rem' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C', fontSize: '1.1rem', fontWeight: 600, marginTop: '0.25rem' }}>
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-full overflow-hidden" style={{ border: '1px solid #EBE0C4' }}>
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        style={{ fontFamily: '"Lato"', color: '#2C2C2C' }}>−</button>
                      <span className="w-8 text-center text-sm" style={{ fontFamily: '"Lato"', color: '#2C2C2C' }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        style={{ fontFamily: '"Lato"', color: '#2C2C2C' }}>+</button>
                    </div>
                    <button onClick={() => removeFromCart(item._id)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors"
                      style={{ color: '#999' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
            <button onClick={clearCart} className="text-sm hover:underline transition-colors mt-2"
              style={{ color: '#999', fontFamily: '"Lato"' }}>Clear Cart</button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl p-6 sticky top-24" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
              <h3 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.3rem', marginBottom: '1.5rem' }}>
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                {cart.map(item => (
                  <div key={item._id} className="flex justify-between text-sm" style={{ fontFamily: '"Lato"', color: '#666' }}>
                    <span className="truncate mr-2">{item.title} × {item.quantity}</span>
                    <span className="flex-shrink-0">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4 mb-6" style={{ borderTop: '1px solid #EBE0C4' }}>
                <div className="flex justify-between items-center">
                  <span style={{ fontFamily: '"Lato"', color: '#2C2C2C', fontWeight: 600 }}>Total</span>
                  <span style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.3rem', fontWeight: 700 }}>
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
                <p style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                  Cash on Delivery
                </p>
              </div>
              <button onClick={() => navigate('/checkout')}
                className="btn-gold w-full py-4 rounded-full text-sm uppercase tracking-widest font-semibold"
                style={{ fontFamily: '"Lato"' }}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
