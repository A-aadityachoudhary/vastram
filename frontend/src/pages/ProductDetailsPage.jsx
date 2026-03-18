import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI, reviewAPI } from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const StarRating = ({ rating, interactive = false, onChange }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map(i => (
      <button key={i} onClick={() => interactive && onChange && onChange(i)}
        className={interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}
        type="button">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
          fill={i <= rating ? '#C8A96E' : 'none'} viewBox="0 0 24 24" stroke="#C8A96E" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      </button>
    ))}
  </div>
);

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({ comment: '', rating: 5 });
  const [submitting, setSubmitting] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    Promise.all([
      productAPI.getById(id),
      reviewAPI.getByProduct(id)
    ]).then(([pRes, rRes]) => {
      setProduct(pRes.data);
      setReviews(rRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setSubmitting(true);
    try {
      const res = await reviewAPI.create(id, newReview);
      setReviews(prev => [res.data, ...prev]);
      setNewReview({ comment: '', rating: 5 });
      const pRes = await productAPI.getById(id);
      setProduct(pRes.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Could not submit review');
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#FFF8ED' }}>
        <div className="w-12 h-12 border-4 border-yellow-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center" style={{ background: '#FFF8ED' }}>
      <p style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.5rem' }}>Product not found</p>
    </div>;
  }

  const imageUrl = product.image
    ? (product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`)
    : `https://via.placeholder.com/600x700/F5EDD8/C8A96E?text=${encodeURIComponent(product.title)}`;

  return (
    <div style={{ background: '#FFF8ED', minHeight: '100vh' }} className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 flex gap-2 items-center" style={{ fontFamily: '"Lato", sans-serif', fontSize: '0.85rem', color: '#888' }}>
          <button onClick={() => navigate('/')} className="hover:text-yellow-700">Home</button>
          <span>/</span>
          <button onClick={() => navigate(`/products/${product.category}`)} className="hover:text-yellow-700">{product.category}</button>
          <span>/</span>
          <span style={{ color: '#2C2C2C' }}>{product.title}</span>
        </nav>

        {/* Main Product */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden" style={{ background: '#F5EDD8', height: '520px' }}>
            <img src={imageUrl} alt={product.title} className="w-full h-full object-cover"
              onError={e => { e.target.src = `https://via.placeholder.com/600x700/F5EDD8/C8A96E?text=Vastram`; }} />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs uppercase tracking-widest"
              style={{ background: '#F5EDD8', color: '#9A7B2E', fontFamily: '"Lato"', width: 'fit-content', border: '1px solid #EBE0C4' }}>
              {product.category}'s Collection
            </span>
            <h1 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 600, lineHeight: 1.2, marginBottom: '1rem' }}>
              {product.title}
            </h1>

            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={Math.round(product.averageRating || 0)} />
              <span style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.85rem' }}>
                {product.averageRating > 0 ? `${product.averageRating} / 5` : 'No ratings yet'} ({product.numReviews} reviews)
              </span>
            </div>

            <p style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>
              ₹{product.price.toLocaleString()}
            </p>

            <p style={{ color: '#666', fontFamily: '"Lato"', lineHeight: '1.8', fontSize: '0.95rem', marginBottom: '2rem' }}>
              {product.description}
            </p>

            <div className="flex gap-4">
              <button onClick={handleAddToCart} className="btn-gold flex-1 py-4 rounded-full text-sm font-semibold uppercase tracking-wider transition-all"
                style={{ fontFamily: '"Lato"' }}>
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button onClick={() => { addToCart(product); navigate('/cart'); }}
                className="flex-1 py-4 rounded-full text-sm font-semibold uppercase tracking-wider border transition-all"
                style={{ fontFamily: '"Lato"', border: '1px solid #2C2C2C', color: '#2C2C2C', background: 'transparent' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#2C2C2C'; e.currentTarget.style.color = '#C8A96E'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#2C2C2C'; }}>
                Buy Now
              </button>
            </div>

            <div className="mt-6 pt-6 flex gap-6" style={{ borderTop: '1px solid #EBE0C4' }}>
              {['Cash on Delivery', 'Free Returns', 'Genuine Product'].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span style={{ color: '#C8A96E', fontSize: '0.9rem' }}>✓</span>
                  <span style={{ color: '#666', fontFamily: '"Lato"', fontSize: '0.8rem' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Review form */}
          <div className="rounded-2xl p-8" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
            <h3 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.4rem', marginBottom: '1.5rem' }}>
              Write a Review
            </h3>
            {user ? (
              <form onSubmit={handleReviewSubmit}>
                <div className="mb-4">
                  <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                    Your Rating
                  </label>
                  <StarRating rating={newReview.rating} interactive onChange={r => setNewReview(p => ({ ...p, rating: r }))} />
                </div>
                <div className="mb-4">
                  <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                    Comment
                  </label>
                  <textarea value={newReview.comment} onChange={e => setNewReview(p => ({ ...p, comment: e.target.value }))}
                    rows={4} required
                    className="w-full rounded-xl p-3 outline-none resize-none text-sm"
                    style={{ background: '#FFF8ED', border: '1px solid #EBE0C4', fontFamily: '"Lato"', color: '#2C2C2C' }}
                    placeholder="Share your thoughts about this product..." />
                </div>
                <button type="submit" disabled={submitting} className="btn-gold w-full py-3 rounded-full text-sm uppercase tracking-widest font-semibold"
                  style={{ fontFamily: '"Lato"', opacity: submitting ? 0.7 : 1 }}>
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <p style={{ color: '#888', fontFamily: '"Lato"', marginBottom: '1rem' }}>Sign in to leave a review</p>
                <button onClick={() => navigate('/login')} className="btn-gold px-8 py-3 rounded-full text-sm uppercase tracking-widest"
                  style={{ fontFamily: '"Lato"' }}>Sign In</button>
              </div>
            )}
          </div>

          {/* Reviews list */}
          <div>
            <h3 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.4rem', marginBottom: '1.5rem' }}>
              Customer Reviews ({reviews.length})
            </h3>
            {reviews.length === 0 ? (
              <p style={{ color: '#888', fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.1rem' }}>
                Be the first to review this product.
              </p>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {reviews.map(r => (
                  <div key={r._id} className="rounded-xl p-5" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
                    <div className="flex items-center justify-between mb-2">
                      <span style={{ fontFamily: '"Lato"', fontWeight: 600, color: '#2C2C2C', fontSize: '0.9rem' }}>
                        {r.userId?.name || 'Anonymous'}
                      </span>
                      <StarRating rating={r.rating} />
                    </div>
                    <p style={{ color: '#666', fontFamily: '"Lato"', fontSize: '0.9rem', lineHeight: '1.6' }}>{r.comment}</p>
                    <p style={{ color: '#aaa', fontFamily: '"Lato"', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                      {new Date(r.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
