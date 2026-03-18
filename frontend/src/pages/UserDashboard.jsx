import React, { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { orderAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const statusColors = {
  Pending:   { bg: '#FEF3C7', color: '#D97706', dot: '#D97706' },
  Shipped:   { bg: '#DBEAFE', color: '#2563EB', dot: '#2563EB' },
  Delivered: { bg: '#D1FAE5', color: '#059669', dot: '#059669' },
  Cancelled: { bg: '#FEE2E2', color: '#DC2626', dot: '#DC2626' },
};

const UserDashboard = () => {
  const { user }   = useAuth();
  const location   = useLocation();
  const navigate   = useNavigate();

  const [orders,      setOrders]      = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [fetchError,  setFetchError]  = useState('');
  const [showSuccess, setShowSuccess] = useState(!!location.state?.orderPlaced);

  // Fetch THIS user's orders from backend — JWT on server filters by userId automatically
  const fetchMyOrders = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      const res = await orderAPI.myOrders();
      setOrders(res.data);
    } catch (err) {
      setFetchError(
        err.response?.status === 401
          ? 'Session expired. Please sign in again.'
          : 'Could not load orders. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    fetchMyOrders();
  }, [user, fetchMyOrders, navigate]);

  useEffect(() => {
    if (!showSuccess) return;
    const t = setTimeout(() => setShowSuccess(false), 5000);
    return () => clearTimeout(t);
  }, [showSuccess]);

  return (
    <div style={{ background: '#FFF8ED', minHeight: '100vh' }} className="py-12 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Success banner */}
        {showSuccess && (
          <div className="mb-6 p-4 rounded-xl flex items-center gap-3"
            style={{ background: '#D1FAE5', border: '1px solid #6EE7B7' }}>
            <span style={{ fontSize: '1.4rem' }}>🎉</span>
            <div>
              <p style={{ fontFamily: '"Lato"', fontWeight: 700, color: '#059669', fontSize: '1rem' }}>
                Order placed successfully!
              </p>
              <p style={{ fontFamily: '"Lato"', color: '#065F46', fontSize: '0.85rem' }}>
                Your order will arrive via Cash on Delivery.
              </p>
            </div>
          </div>
        )}

        {/* Header — shows the REAL logged-in user's name & email */}
        <div className="mb-8">
          <p style={{ color: '#C8A96E', fontFamily: '"Lato"', letterSpacing: '0.2em',
            fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            My Account
          </p>
          <h1 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C',
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 600 }}>
            Welcome, {user?.name}
          </h1>
          <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            {user?.email}
          </p>
        </div>

        {/* Stats — derived from THIS user's real orders only */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Orders', value: orders.length },
            { label: 'Delivered',    value: orders.filter(o => o.orderStatus === 'Delivered').length },
            { label: 'Pending',      value: orders.filter(o => o.orderStatus === 'Pending').length },
            { label: 'Shipped',      value: orders.filter(o => o.orderStatus === 'Shipped').length },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl p-5 text-center"
              style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
              <p style={{ fontFamily: '"Playfair Display", serif', color: '#C8A96E',
                fontSize: '2rem', fontWeight: 700 }}>{stat.value}</p>
              <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.8rem', marginTop: '0.25rem' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Order History header + refresh */}
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.5rem' }}>
            Order History
          </h2>
          <button onClick={fetchMyOrders}
            style={{ fontFamily: '"Lato"', fontSize: '0.8rem', color: '#C8A96E',
              background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
            ↺ Refresh
          </button>
        </div>

        {/* Fetch error */}
        {fetchError && (
          <div className="mb-4 p-4 rounded-xl"
            style={{ background: '#FEE2E2', color: '#DC2626', fontFamily: '"Lato"', fontSize: '0.9rem' }}>
            {fetchError}
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse rounded-2xl"
                style={{ height: '140px', background: '#F5EDD8' }} />
            ))}
          </div>

        ) : orders.length === 0 ? (
          <div className="text-center py-16 rounded-2xl"
            style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
            <p style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C',
              fontSize: '1.3rem', marginBottom: '0.5rem' }}>No orders yet</p>
            <p style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Explore our collections and place your first order
            </p>
            <button onClick={() => navigate('/products')}
              className="btn-gold px-8 py-3 rounded-full text-sm uppercase tracking-widest font-semibold"
              style={{ fontFamily: '"Lato"' }}>
              Browse Collections
            </button>
          </div>

        ) : (
          <div className="space-y-4">
            {orders.map(order => {
              const s = statusColors[order.orderStatus] || statusColors.Pending;
              return (
                <div key={order._id} className="rounded-2xl p-6"
                  style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>

                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.75rem',
                        textTransform: 'uppercase', letterSpacing: '0.1em' }}>Order ID</p>
                      <p style={{ fontFamily: '"Lato"', color: '#2C2C2C',
                        fontSize: '0.85rem', fontWeight: 600 }}>
                        #{order._id.slice(-8).toUpperCase()}
                      </p>
                    </div>

                    <div className="text-center">
                      <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.75rem',
                        textTransform: 'uppercase', letterSpacing: '0.1em' }}>Date</p>
                      <p style={{ fontFamily: '"Lato"', color: '#2C2C2C', fontSize: '0.85rem' }}>
                        {new Date(order.createdAt).toLocaleDateString('en-IN',
                          { day: '2-digit', month: 'short', year: 'numeric' })}
                      </p>
                    </div>

                    <div className="text-center">
                      <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.75rem',
                        textTransform: 'uppercase', letterSpacing: '0.1em' }}>Total</p>
                      <p style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C',
                        fontSize: '1.1rem', fontWeight: 700 }}>
                        ₹{order.totalPrice.toLocaleString()}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                      style={{ background: s.bg, color: s.color, fontFamily: '"Lato"' }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
                      {order.orderStatus}
                    </span>
                  </div>

                  {/* Ordered items */}
                  <div className="flex flex-wrap gap-3 mb-4">
                    {order.products.map((item, idx) => {
                      const p = item.productId;
                      if (!p) return null;
                      const imgUrl = p.image
                        ? (p.image.startsWith('http') ? p.image : `http://localhost:5000${p.image}`)
                        : 'https://via.placeholder.com/60x70/F5EDD8/C8A96E?text=V';
                      return (
                        <div key={idx} className="flex items-center gap-2 rounded-xl p-2"
                          style={{ background: '#FFF8ED', border: '1px solid #EBE0C4' }}>
                          <img src={imgUrl} alt={p.title}
                            className="w-10 h-12 object-cover rounded-lg"
                            onError={e => { e.target.src = 'https://via.placeholder.com/60x70/F5EDD8/C8A96E?text=V'; }} />
                          <div>
                            <p style={{ fontFamily: '"Lato"', color: '#2C2C2C',
                              fontSize: '0.8rem', fontWeight: 600, maxWidth: '140px' }}
                              className="truncate">{p.title}</p>
                            <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.75rem' }}>
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Delivery address */}
                  <p className="text-sm" style={{ color: '#888', fontFamily: '"Lato"' }}>
                    📍 {order.deliveryAddress.fullAddress}, {order.deliveryAddress.city},{' '}
                    {order.deliveryAddress.state} — {order.deliveryAddress.postalCode}
                  </p>

                  {/* Payment badge */}
                  <div className="mt-2">
                    <span style={{ fontFamily: '"Lato"', fontSize: '0.75rem', color: '#9A7B2E',
                      background: '#F5EDD8', padding: '0.2rem 0.75rem',
                      borderRadius: '999px', border: '1px solid #EBE0C4' }}>
                      💵 {order.paymentMethod}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
