import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ background: '#1A1A1A' }} className="sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span style={{ fontFamily: '"Playfair Display", serif', color: '#C8A96E', fontSize: '1.75rem', letterSpacing: '0.15em', fontWeight: 700 }}>
              <img className='w-12 rounded-[50%] ' src="/tushar.jpeg" alt="" />
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/products/Men" style={{ fontFamily: '"Lato", sans-serif', color: '#F5EDD8', letterSpacing: '0.12em', fontSize: '0.85rem', fontWeight: 400 }}
              className="hover:text-yellow-400 transition-colors uppercase tracking-widest">Men</Link>
            <Link to="/products/Women" style={{ fontFamily: '"Lato", sans-serif', color: '#F5EDD8', letterSpacing: '0.12em', fontSize: '0.85rem', fontWeight: 400 }}
              className="hover:text-yellow-400 transition-colors uppercase tracking-widest">Women</Link>
            <Link to="/products" style={{ fontFamily: '"Lato", sans-serif', color: '#F5EDD8', letterSpacing: '0.12em', fontSize: '0.85rem', fontWeight: 400 }}
              className="hover:text-yellow-400 transition-colors uppercase tracking-widest">All</Link>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link to="/cart" className="relative p-2 group">
              <svg xmlns="http://www.w3.org/2000/svg" style={{ color: '#F5EDD8' }} className="h-6 w-6 group-hover:text-yellow-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: '#C8A96E', fontSize: '0.65rem' }}>
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Auth */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-yellow-700 hover:border-yellow-400 transition-colors">
                  <span style={{ color: '#C8A96E', fontSize: '0.8rem', fontFamily: '"Lato", sans-serif', letterSpacing: '0.05em' }}>{user.name.split(' ')[0]}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" style={{ color: '#C8A96E' }} className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute right-0 mt-1 w-48 rounded-lg shadow-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
                  style={{ background: '#1A1A1A', border: '1px solid #3A3A3A' }}>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="block px-4 py-3 text-sm hover:bg-gray-800 transition-colors"
                      style={{ color: '#C8A96E', fontFamily: '"Lato", sans-serif' }}>Admin Dashboard</Link>
                  )}
                  <Link to="/dashboard" className="block px-4 py-3 text-sm hover:bg-gray-800 transition-colors"
                    style={{ color: '#F5EDD8', fontFamily: '"Lato", sans-serif' }}>My Orders</Link>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-sm hover:bg-gray-800 transition-colors"
                    style={{ color: '#F5EDD8', fontFamily: '"Lato", sans-serif' }}>Sign Out</button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-gold px-4 py-2 rounded-full text-sm font-medium"
                style={{ fontFamily: '"Lato", sans-serif', letterSpacing: '0.08em' }}>Sign In</Link>
            )}

            {/* Mobile menu */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" style={{ color: '#F5EDD8' }}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-gray-700">
            <Link to="/products/Men" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm uppercase tracking-widest"
              style={{ color: '#F5EDD8', fontFamily: '"Lato"' }}>Men</Link>
            <Link to="/products/Women" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm uppercase tracking-widest"
              style={{ color: '#F5EDD8', fontFamily: '"Lato"' }}>Women</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm uppercase tracking-widest"
              style={{ color: '#F5EDD8', fontFamily: '"Lato"' }}>All</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
