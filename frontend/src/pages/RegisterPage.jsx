import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const inputStyle = {
  width: '100%', padding: '0.875rem 1rem', borderRadius: '0.875rem',
  border: '1px solid #EBE0C4', background: '#FFFDF7',
  fontFamily: '"Lato", sans-serif', color: '#2C2C2C', fontSize: '0.95rem',
  outline: 'none', display: 'block'
};

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      const res = await authAPI.register({ name: form.name, email: form.email, password: form.password });
      login(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{ background: '#FFF8ED', minHeight: '100vh' }} className="flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 style={{ fontFamily: '"Playfair Display", serif', color: '#1A1A1A', fontSize: '2.5rem', letterSpacing: '0.15em', fontWeight: 700 }}>
            VASTRAM
          </h1>
          <p style={{ color: '#888', fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.1rem', marginTop: '0.25rem' }}>
            Join our community
          </p>
        </div>

        <div className="rounded-3xl p-8 md:p-10" style={{ background: '#FFFDF7', border: '1px solid #EBE0C4', boxShadow: '0 8px 40px rgba(0,0,0,0.06)' }}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', color: '#2C2C2C', fontSize: '1.6rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            Create Account
          </h2>
          <p style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Already have an account? <Link to="/login" style={{ color: '#C8A96E', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-xl text-sm" style={{ background: '#FEE2E2', color: '#DC2626', fontFamily: '"Lato"' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { field: 'name', label: 'Full Name', type: 'text', placeholder: 'Arjun Sharma' },
              { field: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
              { field: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
              { field: 'confirm', label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
            ].map(({ field, label, type, placeholder }) => (
              <div key={field}>
                <label style={{ color: '#888', fontFamily: '"Lato"', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.4rem' }}>
                  {label}
                </label>
                <input type={type} value={form[field]} onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))}
                  required placeholder={placeholder} style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#C8A96E'}
                  onBlur={e => e.target.style.borderColor = '#EBE0C4'} />
              </div>
            ))}
            <button type="submit" disabled={loading} className="btn-gold w-full py-4 rounded-full text-sm uppercase tracking-widest font-semibold mt-2"
              style={{ fontFamily: '"Lato"', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
