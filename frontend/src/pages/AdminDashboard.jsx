import React, { useState, useEffect, useRef } from 'react';
import { productAPI, orderAPI, adminAPI } from '../utils/api';

const statusColors = {
  Pending: '#D97706', Shipped: '#2563EB', Delivered: '#059669', Cancelled: '#DC2626'
};

const TABS = ['Overview', 'Products', 'Orders'];

const AdminDashboard = () => {
  const [tab, setTab] = useState('Overview');
  const [stats, setStats] = useState({});
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', price: '', category: 'Men' });
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef();

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [sRes, pRes, oRes] = await Promise.all([adminAPI.stats(), productAPI.getAll(), orderAPI.allOrders()]);
      setStats(sRes.data);
      setProducts(pRes.data);
      setOrders(oRes.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchAll(); }, []);

  const openAdd = () => { setEditProduct(null); setFormData({ title: '', description: '', price: '', category: 'Men' }); setImageFile(null); setShowForm(true); };
  const openEdit = (p) => { setEditProduct(p); setFormData({ title: p.title, description: p.description, price: p.price, category: p.category }); setImageFile(null); setShowForm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
      if (imageFile) fd.append('image', imageFile);
      if (editProduct) await productAPI.update(editProduct._id, fd);
      else await productAPI.create(fd);
      setShowForm(false);
      fetchAll();
    } catch (err) { alert(err.response?.data?.message || 'Error saving product'); }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try { await productAPI.delete(id); fetchAll(); } catch (e) { alert('Error deleting product'); }
  };

  const handleStatusChange = async (orderId, status) => {
    try { await orderAPI.updateStatus(orderId, status); fetchAll(); } catch (e) { alert('Error updating status'); }
  };

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem',
    border: '1px solid #EBE0C4', background: '#FFFDF7',
    fontFamily: '"Lato", sans-serif', color: '#2C2C2C', fontSize: '0.9rem', outline: 'none'
  };

  return (
    <div style={{ background: '#FFF8ED', minHeight: '100vh' }} className="py-10 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p style={{ color: '#C8A96E', fontFamily: '"Lato"', letterSpacing: '0.2em', fontSize: '0.75rem', textTransform: 'uppercase' }}>Admin</p>
          <h1 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '2.5rem', fontWeight: 600 }}>Dashboard</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all"
              style={{ fontFamily: '"Lato"', letterSpacing: '0.08em',
                background: tab === t ? '#1A1A1A' : 'transparent',
                color: tab === t ? '#C8A96E' : '#2C2C2C',
                border: tab === t ? '1px solid #C8A96E' : '1px solid #D4C4A0' }}>
              {t}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'Overview' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label: 'Total Users', value: stats.totalUsers || 0, icon: '👤' },
              { label: 'Products', value: stats.totalProducts || 0, icon: '👔' },
              { label: 'Orders', value: stats.totalOrders || 0, icon: '📦' },
              { label: 'Revenue', value: `₹${(stats.totalRevenue || 0).toLocaleString()}`, icon: '💰' },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl p-6 text-center" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>{s.icon}</div>
                <p style={{ fontFamily: '"Playfair Display"', color: '#C8A96E', fontSize: '1.8rem', fontWeight: 700 }}>{s.value}</p>
                <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.8rem' }}>{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* PRODUCTS */}
        {tab === 'Products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C', fontSize: '1.5rem' }}>
                Products ({products.length})
              </h2>
              <button onClick={openAdd} className="btn-gold px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wider"
                style={{ fontFamily: '"Lato"' }}>+ Add Product</button>
            </div>

            {/* Product Form Modal */}
            {showForm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.6)' }}>
                <div className="w-full max-w-lg rounded-3xl p-8" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4', maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex justify-between items-center mb-6">
                    <h3 style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C', fontSize: '1.4rem' }}>
                      {editProduct ? 'Edit Product' : 'Add New Product'}
                    </h3>
                    <button onClick={() => setShowForm(false)} style={{ color: '#888', fontSize: '1.5rem', lineHeight: 1 }}>×</button>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                      { name: 'title', label: 'Title', type: 'text', placeholder: 'Classic Linen Shirt' },
                      { name: 'price', label: 'Price (₹)', type: 'number', placeholder: '1499' },
                    ].map(f => (
                      <div key={f.name}>
                        <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.4rem' }}>{f.label}</label>
                        <input type={f.type} value={formData[f.name]} onChange={e => setFormData(p => ({ ...p, [f.name]: e.target.value }))}
                          required placeholder={f.placeholder} style={inputStyle}
                          onFocus={e => e.target.style.borderColor = '#C8A96E'}
                          onBlur={e => e.target.style.borderColor = '#EBE0C4'} />
                      </div>
                    ))}
                    <div>
                      <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.4rem' }}>Category</label>
                      <select value={formData.category} onChange={e => setFormData(p => ({ ...p, category: e.target.value }))} style={inputStyle}>
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.4rem' }}>Description</label>
                      <textarea value={formData.description} onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                        required rows={3} style={{ ...inputStyle, resize: 'none' }}
                        onFocus={e => e.target.style.borderColor = '#C8A96E'}
                        onBlur={e => e.target.style.borderColor = '#EBE0C4'} />
                    </div>
                    <div>
                      <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.4rem' }}>Product Image</label>
                      <input type="file" accept="image/*" ref={fileRef} onChange={e => setImageFile(e.target.files[0])} style={inputStyle} />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button type="button" onClick={() => setShowForm(false)}
                        className="flex-1 py-3 rounded-full text-sm uppercase tracking-wider border transition-all"
                        style={{ fontFamily: '"Lato"', border: '1px solid #D4C4A0', color: '#888', background: 'transparent' }}>Cancel</button>
                      <button type="submit" disabled={submitting} className="btn-gold flex-1 py-3 rounded-full text-sm uppercase tracking-wider font-semibold"
                        style={{ fontFamily: '"Lato"', opacity: submitting ? 0.7 : 1 }}>
                        {submitting ? 'Saving...' : editProduct ? 'Update' : 'Add Product'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1,2,3,4].map(i => <div key={i} className="animate-pulse rounded-2xl" style={{ height: '280px', background: '#F5EDD8' }} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16 rounded-2xl" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
                <p style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C', fontSize: '1.3rem', marginBottom: '0.5rem' }}>No products yet</p>
                <button onClick={openAdd} className="btn-gold px-6 py-2.5 rounded-full text-sm uppercase tracking-wider mt-3" style={{ fontFamily: '"Lato"' }}>
                  Add First Product
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map(p => {
                  const imgUrl = p.image ? (p.image.startsWith('http') ? p.image : `http://localhost:5000${p.image}`) : `https://via.placeholder.com/300x350/F5EDD8/C8A96E?text=${encodeURIComponent(p.title)}`;
                  return (
                    <div key={p._id} className="rounded-2xl overflow-hidden" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
                      <img src={imgUrl} alt={p.title} className="w-full object-cover" style={{ height: '180px' }}
                        onError={e => { e.target.src = 'https://via.placeholder.com/300x350/F5EDD8/C8A96E?text=Vastram'; }} />
                      <div className="p-4">
                        <span className="text-xs uppercase tracking-widest" style={{ color: '#9A7B2E', fontFamily: '"Lato"' }}>{p.category}</span>
                        <p style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem' }} className="truncate">{p.title}</p>
                        <p style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C', fontWeight: 700, marginBottom: '0.75rem' }}>₹{p.price.toLocaleString()}</p>
                        <div className="flex gap-2">
                          <button onClick={() => openEdit(p)} className="flex-1 py-1.5 rounded-full text-xs uppercase tracking-wider border transition-all"
                            style={{ fontFamily: '"Lato"', border: '1px solid #D4C4A0', color: '#2C2C2C', background: 'transparent' }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#1A1A1A'; e.currentTarget.style.color = '#C8A96E'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#2C2C2C'; }}>Edit</button>
                          <button onClick={() => handleDelete(p._id)} className="flex-1 py-1.5 rounded-full text-xs uppercase tracking-wider border transition-all"
                            style={{ fontFamily: '"Lato"', border: '1px solid #FCA5A5', color: '#DC2626', background: 'transparent' }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#FEE2E2'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>Delete</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ORDERS */}
        {tab === 'Orders' && (
          <div>
            <h2 style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
              All Orders ({orders.length})
            </h2>
            {loading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => <div key={i} className="animate-pulse rounded-2xl" style={{ height: '120px', background: '#F5EDD8' }} />)}
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-16 rounded-2xl" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
                <p style={{ fontFamily: '"Playfair Display"', color: '#888', fontSize: '1.2rem' }}>No orders yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order._id} className="rounded-2xl p-5" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
                    <div className="flex flex-wrap gap-4 items-start justify-between mb-4">
                      <div>
                        <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Order</p>
                        <p style={{ fontFamily: '"Lato"', fontWeight: 600, color: '#2C2C2C', fontSize: '0.9rem' }}>#{order._id.slice(-8).toUpperCase()}</p>
                        <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                          {order.userId?.name} · {order.userId?.email}
                        </p>
                      </div>
                      <div className="text-right">
                        <p style={{ fontFamily: '"Playfair Display"', color: '#2C2C2C', fontSize: '1.1rem', fontWeight: 700 }}>
                          ₹{order.totalPrice.toLocaleString()}
                        </p>
                        <p style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.75rem' }}>
                          {new Date(order.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {order.products.map((item, idx) => {
                        const p = item.productId;
                        if (!p) return null;
                        return (
                          <span key={idx} className="text-xs px-2.5 py-1 rounded-full"
                            style={{ background: '#F5EDD8', color: '#2C2C2C', fontFamily: '"Lato"' }}>
                            {p.title} × {item.quantity}
                          </span>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.8rem' }}>
                        📍 {order.deliveryAddress?.fullAddress}, {order.deliveryAddress?.city}, {order.deliveryAddress?.state}
                      </div>
                      <div className="flex items-center gap-2">
                        <span style={{ fontFamily: '"Lato"', color: '#888', fontSize: '0.8rem' }}>Status:</span>
                        <select value={order.orderStatus} onChange={e => handleStatusChange(order._id, e.target.value)}
                          className="rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer outline-none"
                          style={{ background: '#F5EDD8', color: statusColors[order.orderStatus] || '#888', fontFamily: '"Lato"', border: '1px solid #EBE0C4' }}>
                          {['Pending', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
