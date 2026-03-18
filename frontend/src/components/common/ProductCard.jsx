import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map(i => (
      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5"
        fill={i <= rating ? '#C8A96E' : 'none'} viewBox="0 0 24 24" stroke="#C8A96E" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ))}
  </div>
);

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const imageUrl = product.image
    ? (product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`)
    : `https://via.placeholder.com/400x500/F5EDD8/C8A96E?text=${encodeURIComponent(product.title)}`;

  return (
    <div className="product-card rounded-2xl overflow-hidden group"
      style={{ background: '#FFFDF7', border: '1px solid #EBE0C4' }}>
      {/* Image */}
      <Link to={`/product/${product._id}`} className="block overflow-hidden" style={{ height: '280px' }}>
        <img src={imageUrl} alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={e => { e.target.src = `https://via.placeholder.com/400x500/F5EDD8/C8A96E?text=Vastram`; }} />
      </Link>

      {/* Badge */}
      <div className="px-4 pt-3">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium"
          style={{ background: '#F5EDD8', color: '#9A7B2E', fontFamily: '"Lato", sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.7rem' }}>
          {product.category}
        </span>
      </div>

      {/* Info */}
      <div className="p-4 pt-2">
        <Link to={`/product/${product._id}`}>
          <h3 className="font-semibold mb-1 hover:text-yellow-700 transition-colors line-clamp-1"
            style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1rem' }}>
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={Math.round(product.averageRating || 0)} />
          <span style={{ color: '#888', fontSize: '0.75rem', fontFamily: '"Lato"' }}>
            ({product.numReviews || 0})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.15rem', fontWeight: 600 }}>
            ₹{product.price.toLocaleString()}
          </span>
          <button onClick={() => addToCart(product)}
            className="btn-gold px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider"
            style={{ fontFamily: '"Lato", sans-serif' }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
