import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../utils/api';

const inputStyle = {
  width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem',
  border: '1px solid #EBE0C4', background: '#FFFDF7',
  fontFamily: '"Lato", sans-serif', color: '#2C2C2C', fontSize: '0.9rem',
  outline: 'none',
};

const CheckoutPage = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  // Pre-fill name from the logged-in user — no hardcoded placeholder names
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: '',
    city: '',
    state: '',
    postalCode: '',
    fullAddress: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await orderAPI.create({
        products: cart.map(item => ({ productId: item._id, quantity: item.quantity })),
        deliveryAddress: form
      });
      clearCart();
      navigate('/dashboard', { state: { orderPlaced: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{ background: '#FFF8ED', minHeight: '100vh' }} className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 600, marginBottom: '2rem' }}>
          Checkout
        </h1>

        {error && (
          <div className="mb-4 p-4 rounded-xl" style={{ background: '#FEE2E2', color: '#DC2626', fontFamily: '"Lato"', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Delivery form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <div className="rounded-2xl p-8" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.3rem', marginBottom: '1.5rem' }}>
                  Delivery Address
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'name', label: 'Full Name', placeholder: 'Your full name', full: true },
                    { name: 'phone', label: 'Phone Number', placeholder: '+91 98765 43210' },
                    { name: 'city', label: 'City', placeholder: 'Mumbai' },
                    { name: 'state', label: 'State', placeholder: 'Maharashtra' },
                    { name: 'postalCode', label: 'Postal Code', placeholder: '400001' },
                  ].map(field => (
                    <div key={field.name} className={field.full ? 'sm:col-span-2' : ''}>
                      <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.4rem' }}>
                        {field.label}
                      </label>
                      <input name={field.name} value={form[field.name]} onChange={handleChange}
                        required placeholder={field.placeholder} style={inputStyle}
                        onFocus={e => e.target.style.borderColor = '#C8A96E'}
                        onBlur={e => e.target.style.borderColor = '#EBE0C4'} />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.4rem' }}>
                      Full Address
                    </label>
                    <textarea name="fullAddress" value={form.fullAddress} onChange={handleChange}
                      required rows={3} placeholder="House/Flat No, Street, Locality..."
                      style={{ ...inputStyle, resize: 'none' }}
                      onFocus={e => e.target.style.borderColor = '#C8A96E'}
                      onBlur={e => e.target.style.borderColor = '#EBE0C4'} />
                  </div>
                </div>
              </div>

              {/* Payment info */}
              <div className="rounded-2xl p-6" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.2rem', marginBottom: '1rem' }}>
                  Payment Method
                </h3>
                <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: '#FFF8ED', border: '2px solid #C8A96E' }}>
                  <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#C8A96E' }}>
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <div>
                    <p style={{ fontFamily: '"Lato"', fontWeight: 600, color: '#2C2C2C', fontSize: '0.95rem' }}>Cash on Delivery</p>
                    <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.8rem' }}>Pay when your order arrives</p>
                  </div>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-gold w-full py-4 rounded-full text-sm uppercase tracking-widest font-semibold"
                style={{ fontFamily: '"Lato"', opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="rounded-2xl p-6 sticky top-24" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
              <h3 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.2rem', marginBottom: '1.5rem' }}>
                Order Summary ({cart.length} items)
              </h3>
              <div className="space-y-3 mb-6">
                {cart.map(item => (
                  <div key={item._id} className="flex justify-between text-sm" style={{ fontFamily: '"Lato"', color: '#666' }}>
                    <span className="truncate mr-2">{item.title} × {item.quantity}</span>
                    <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4" style={{ borderTop: '1px solid #EBE0C4' }}>
                <div className="flex justify-between items-center mb-1">
                  <span style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.9rem' }}>Subtotal</span>
                  <span style={{ fontFamily: '"Lato"', color: '#2C2C2C' }}>₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.9rem' }}>Delivery</span>
                  <span style={{ color: '#22C55E', fontFamily: '"Lato"', fontSize: '0.9rem' }}>Free</span>
                </div>
                <div className="flex justify-between items-center pt-3" style={{ borderTop: '1px solid #EBE0C4' }}>
                  <span style={{ fontFamily: '"Lato"', fontWeight: 700, color: '#2C2C2C' }}>Total</span>
                  <span style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.3rem', fontWeight: 700 }}>
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
