import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../utils/api';
import ProductCard from '../components/common/ProductCard';

const slides = [
  {
    id: 1,
    category: 'Men',
    title: "Men's Collection",
    subtitle: 'Timeless Elegance for the Modern Man',
    cta: 'Explore Men',
    bg: 'linear-gradient(135deg, #1A1A1A 0%, #2C2C2C 50%, #3D2B1F 100%)',
    accent: '#C8A96E',
    imageUrl: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=80',
  },
  {
    id: 2,
    category: 'Women',
    title: "Women's Collection",
    subtitle: 'Grace Woven into Every Thread',
    cta: 'Explore Women',
    bg: 'linear-gradient(135deg, #2C1A1A 0%, #3D2020 50%, #4A2828 100%)',
    accent: '#E8C4A0',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80',
  }
];

const Slider = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden" style={{ height: '88vh', minHeight: '520px' }}>
      {slides.map((slide, idx) => (
        <div key={slide.id}
          onClick={() => navigate(`/products/${slide.category}`)}
          className="absolute inset-0 cursor-pointer"
          style={{
            opacity: idx === current ? 1 : 0,
            transition: 'opacity 0.8s ease-in-out',
            zIndex: idx === current ? 1 : 0
          }}>
          {/* Background image */}
          <img src={slide.imageUrl} alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.45 }} />
          {/* Gradient overlay */}
          <div className="absolute inset-0" style={{ background: slide.bg, opacity: 0.75 }} />
          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-center items-start px-10 md:px-24 max-w-4xl">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold"
              style={{ background: 'rgba(200,169,110,0.2)', color: slide.accent, border: `1px solid ${slide.accent}`, fontFamily: '"Lato", sans-serif' }}>
              New Season
            </span>
            <h1 style={{ fontFamily: '"Playfair Display", serif', color: '#FFFDF7', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.1, fontWeight: 700, marginBottom: '1rem' }}>
              {slide.title}
            </h1>
            <p style={{ color: '#D4C4A0', fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', fontStyle: 'italic', marginBottom: '2rem', maxWidth: '480px' }}>
              {slide.subtitle}
            </p>
            <button className="btn-gold px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest"
              style={{ fontFamily: '"Lato", sans-serif' }}>
              {slide.cta}
            </button>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, i) => (
          <button key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
            className="rounded-full transition-all duration-300"
            style={{ width: i === current ? '2rem' : '0.5rem', height: '0.5rem', background: i === current ? '#C8A96E' : 'rgba(255,255,255,0.4)' }} />
        ))}
      </div>

      {/* Arrows */}
      <button onClick={(e) => { e.stopPropagation(); setCurrent(p => (p - 1 + slides.length) % slides.length); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full transition-all"
        style={{ background: 'rgba(200,169,110,0.3)', border: '1px solid rgba(200,169,110,0.5)', color: '#C8A96E' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(200,169,110,0.6)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(200,169,110,0.3)'}>
        ‹
      </button>
      <button onClick={(e) => { e.stopPropagation(); setCurrent(p => (p + 1) % slides.length); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full transition-all"
        style={{ background: 'rgba(200,169,110,0.3)', border: '1px solid rgba(200,169,110,0.5)', color: '#C8A96E', fontSize: '1.4rem' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(200,169,110,0.6)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(200,169,110,0.3)'}>
        ›
      </button>
    </div>
  );
};

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    productAPI.getAll().then(res => {
      setFeatured(res.data.slice(0, 8));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ background: '#FFF8ED' }}>
      <Slider />

      {/* Categories */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p style={{ color: '#C8A96E', fontFamily: '"Lato", sans-serif', letterSpacing: '0.25em', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Our Collections</p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600 }}>
            Shop by Category
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { label: 'Men', img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80', subtitle: 'Classic & Contemporary' },
            { label: 'Women', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80', subtitle: 'Graceful & Timeless' }
          ].map(cat => (
            <div key={cat.label} onClick={() => navigate(`/products/${cat.label}`)}
              className="relative overflow-hidden rounded-2xl cursor-pointer group"
              style={{ height: '420px', border: '1px solid #EBE0C4' }}>
              <img src={cat.img} alt={cat.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                style={{ opacity: 0.8 }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,26,26,0.85) 0%, transparent 60%)' }} />
              <div className="absolute bottom-0 left-0 p-8">
                <p style={{ color: '#C8A96E', fontFamily: '"Lato", sans-serif', letterSpacing: '0.2em', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{cat.subtitle}</p>
                <h3 style={{ fontFamily: '"Playfair Display", serif', color: '#FFFDF7', fontSize: '2.2rem', fontWeight: 700, marginBottom: '1rem' }}>{cat.label}'s</h3>
                <span className="btn-gold px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold inline-block"
                  style={{ fontFamily: '"Lato", sans-serif' }}>Shop Now</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p style={{ color: '#C8A96E', fontFamily: '"Lato", sans-serif', letterSpacing: '0.25em', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Handpicked</p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 600 }}>
            Featured Pieces
          </h2>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse rounded-2xl overflow-hidden" style={{ height: '380px', background: '#F5EDD8' }} />
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        ) : (
          <div className="text-center py-16">
            <p style={{ color: '#888', fontFamily: '"Cormorant Garamond", serif', fontSize: '1.3rem', fontStyle: 'italic' }}>
              No products yet. Check back soon.
            </p>
          </div>
        )}
        {featured.length > 0 && (
          <div className="text-center mt-10">
            <button onClick={() => navigate('/products')} className="btn-gold px-10 py-3.5 rounded-full text-sm uppercase tracking-widest font-semibold"
              style={{ fontFamily: '"Lato", sans-serif' }}>View All Products</button>
          </div>
        )}
      </section>

      {/* Brand values */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="rounded-3xl p-10 md:p-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          style={{ background: '#1A1A1A' }}>
          {[
            { icon: '✦', title: 'Premium Quality', desc: 'Every piece crafted with finest materials' },
            { icon: '⟳', title: 'Easy Returns', desc: '30-day hassle-free return policy' },
            { icon: '🚚', title: 'Free Delivery', desc: 'On orders above ₹1,999' },
          ].map((item, i) => (
            <div key={i}>
              <div style={{ fontSize: '2rem', color: '#C8A96E', marginBottom: '0.75rem' }}>{item.icon}</div>
              <h4 style={{ fontFamily: '"Playfair Display", serif', color: '#FFFDF7', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.title}</h4>
              <p style={{ color: '#888', fontFamily: '"Lato", sans-serif', fontSize: '0.9rem' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
