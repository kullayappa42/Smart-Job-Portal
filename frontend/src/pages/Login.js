
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(form.username, form.password);

      if (user.role === 'STUDENT') {
        navigate('/jobs');
      } else if (user.role === 'RECRUITER') {
        navigate('/recruiter/dashboard');
      } else {
        navigate('/admin/dashboard');
      }
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Unable to sign in. Check your credentials and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sp-auth">

      <aside className="sp-auth-side">
        <Link to="/" className="sp-auth-logo">
          Smart<span>Job</span> Portal
        </Link>

        <div className="sp-side-content">
          <div className="sp-auth-icon">💼</div>

          <h1>Your future starts here.</h1>

          <p>
            Discover career opportunities, connect with
            employers and build your professional future.
          </p>

          <div className="sp-side-feature">
            ✓ Discover your dream job
          </div>

          <div className="sp-side-feature">
            ✓ Connect with recruiters
          </div>

          <div className="sp-side-feature">
            ✓ Track your applications
          </div>
        </div>

        <small>© {new Date().getFullYear()} Smart Job Portal</small>
      </aside>

      <main className="sp-auth-main">
        <div className="sp-auth-card">

          <Link to="/" className="sp-back">
            ← Back to home
          </Link>

          <span className="sp-auth-tag">WELCOME BACK</span>

          <h2>Sign in to your account</h2>

          <p className="sp-auth-sub">
            Continue your career journey.
          </p>

          {error && (
            <div className="sp-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="sp-field">
              <label htmlFor="login-username">Username</label>

              <input
                id="login-username"
                type="text"
                name="username"
                placeholder="Enter your username"
                value={form.username}
                onChange={handleChange}
                autoComplete="username"
                required
                autoFocus
              />
            </div>

            <div className="sp-field">
              <label htmlFor="login-password">Password</label>

              <div className="sp-password">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="sp-show"
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="sp-submit"
              disabled={loading}
            >
              {loading && <span className="sp-spinner" />}
              {loading ? 'Signing in...' : 'Sign in →'}
            </button>

          </form>

          <div className="sp-auth-footer">
            New to Smart Job Portal?{' '}
            <Link to="/register">Create an account</Link>
          </div>

        </div>
      </main>
    </div>
  );
}
