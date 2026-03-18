import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ background: '#1A1A1A', borderTop: '1px solid #3A3A3A' }} className="mt-20">
    <div className="max-w-7xl mx-auto px-6 py-14">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
          <h2 style={{ fontFamily: '"Playfair Display", serif', color: '#C8A96E', fontSize: '2rem', letterSpacing: '0.15em', fontWeight: 700 }}>
            VASTRAM
          </h2>
          <p style={{ color: '#888', fontFamily: '"Lato", sans-serif', lineHeight: '1.7', marginTop: '1rem', maxWidth: '320px', fontSize: '0.9rem' }}>
            Crafting timeless fashion for the modern soul. Where elegance meets everyday wear.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#C8A96E', fontFamily: '"Lato", sans-serif', letterSpacing: '0.15em', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Collections
          </h4>
          {['Men', 'Women', 'All Products'].map((label, i) => (
            <Link key={i} to={label === 'All Products' ? '/products' : `/products/${label}`}
              style={{ color: '#888', fontFamily: '"Lato", sans-serif', fontSize: '0.9rem', display: 'block', marginBottom: '0.6rem' }}
              className="hover:text-yellow-400 transition-colors">{label}</Link>
          ))}
        </div>

        {/* Account */}
        <div>
          <h4 style={{ color: '#C8A96E', fontFamily: '"Lato", sans-serif', letterSpacing: '0.15em', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Account
          </h4>
          {[['Sign In', '/login'], ['Register', '/register'], ['My Orders', '/dashboard']].map(([label, to], i) => (
            <Link key={i} to={to}
              style={{ color: '#888', fontFamily: '"Lato", sans-serif', fontSize: '0.9rem', display: 'block', marginBottom: '0.6rem' }}
              className="hover:text-yellow-400 transition-colors">{label}</Link>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid #2C2C2C', marginTop: '3rem', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <p style={{ color: '#555', fontFamily: '"Lato", sans-serif', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Vastram. All rights reserved.
        </p>
        <p style={{ color: '#555', fontFamily: '"Lato", sans-serif', fontSize: '0.8rem' }}>
          Premium Fashion Brand
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
