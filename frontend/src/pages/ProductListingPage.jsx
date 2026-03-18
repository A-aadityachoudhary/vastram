import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productAPI } from '../utils/api';
import ProductCard from '../components/common/ProductCard';

const ProductListingPage = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(category || 'All');

  useEffect(() => {
    setActiveCategory(category || 'All');
  }, [category]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (activeCategory !== 'All') params.category = activeCategory;
    if (search) params.search = search;
    productAPI.getAll(params).then(res => {
      setProducts(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [activeCategory, search]);

  return (
    <div style={{ background: '#FFF8ED', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: '#1A1A1A', paddingTop: '4rem', paddingBottom: '4rem' }} className="px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p style={{ color: '#C8A96E', fontFamily: '"Lato", sans-serif', letterSpacing: '0.25em', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Vastram</p>
          <h1 style={{ fontFamily: '"Playfair Display", serif', color: '#FFFDF7', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 600 }}>
            {activeCategory === 'All' ? 'All Collections' : `${activeCategory}'s Collection`}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex gap-2">
            {['All', 'Men', 'Women'].map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all"
                style={{
                  fontFamily: '"Lato", sans-serif',
                  letterSpacing: '0.1em',
                  background: activeCategory === cat ? '#1A1A1A' : 'transparent',
                  color: activeCategory === cat ? '#C8A96E' : '#2C2C2C',
                  border: activeCategory === cat ? '1px solid #C8A96E' : '1px solid #D4C4A0',
                }}>
                {cat}
              </button>
            ))}
          </div>
          <div className="relative">
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              className="pl-10 pr-4 py-2.5 rounded-full text-sm outline-none w-64"
              style={{ background: '#FFFDF7', border: '1px solid #EBE0C4', fontFamily: '"Lato", sans-serif', color: '#2C2C2C' }} />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3.5 top-3" style={{ color: '#C8A96E' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Product count */}
        <p style={{ color: '#888', fontFamily: '"Lato", sans-serif', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          {loading ? 'Loading...' : `${products.length} products found`}
        </p>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse rounded-2xl" style={{ height: '380px', background: '#F5EDD8' }} />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        ) : (
          <div className="text-center py-24">
            <p style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.5rem', marginBottom: '0.5rem' }}>No products found</p>
            <p style={{ color: '#888', fontFamily: '"Lato", sans-serif' }}>Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListingPage;
