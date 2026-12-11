
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('STUDENT');

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone: '',
  });

  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Basic password strength indicator
  const strength = [
    form.password.length >= 8,
    /[A-Z]/.test(form.password),
    /[a-z]/.test(form.password),
    /[0-9]/.test(form.password),
    /[^A-Za-z0-9]/.test(form.password),
  ].filter(Boolean).length;

  const strengthLabel =
    strength <= 2 ? 'Weak' :
    strength <= 4 ? 'Medium' : 'Strong';

  const strengthColor =
    strength <= 2 ? '#dc2626' :
    strength <= 4 ? '#d97706' : '#16a34a';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const user = await register({ ...form, role });

      if (user.role === 'STUDENT') {
        navigate('/jobs');
      } else {
        navigate('/recruiter/dashboard');
      }
    } catch (err) {
      const data = err.response?.data;

      const message =
        data && typeof data === 'object'
          ? Object.values(data).flat().join(' ')
          : 'Registration failed. Please try again.';

      setError(message);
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
          <div className="sp-auth-icon">🚀</div>

          <h1>Start your success story.</h1>

          <p>
            Join our platform and take the next step
            towards your professional goals.
          </p>

          <div className="sp-side-feature">
            ✓ Create your professional profile
          </div>

          <div className="sp-side-feature">
            ✓ Explore career opportunities
          </div>

          <div className="sp-side-feature">
            ✓ Find the right talent
          </div>

          <div className="sp-side-feature">
            ✓ Manage job applications
          </div>
        </div>

        <small>© {new Date().getFullYear()} Smart Job Portal</small>
      </aside>

      <main className="sp-auth-main">
        <div className="sp-auth-card sp-register-card">

          <Link to="/" className="sp-back">
            ← Back to home
          </Link>

          <span className="sp-auth-tag">GET STARTED</span>

          <h2>Create your account</h2>

          <p className="sp-auth-sub">
            Choose your role and begin your journey.
          </p>

          <div className="sp-role-toggle">

            <button
              type="button"
              aria-pressed={role === 'STUDENT'}
              className={role === 'STUDENT' ? 'selected' : ''}
              onClick={() => setRole('STUDENT')}
            >
              <span>🎓</span>
              <strong>Student</strong>
              <small>Find a job</small>
            </button>

            <button
              type="button"
              aria-pressed={role === 'RECRUITER'}
              className={role === 'RECRUITER' ? 'selected' : ''}
              onClick={() => setRole('RECRUITER')}
            >
              <span>🏢</span>
              <strong>Recruiter</strong>
              <small>Hire talent</small>
            </button>

          </div>

          {error && (
            <div className="sp-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="sp-form-row">
              <div className="sp-field">
                <label htmlFor="first-name">First name</label>
                <input
                  id="first-name"
                  type="text"
                  name="first_name"
                  placeholder="First name"
                  value={form.first_name}
                  onChange={handleChange}
                  autoComplete="given-name"
                />
              </div>

              <div className="sp-field">
                <label htmlFor="last-name">Last name</label>
                <input
                  id="last-name"
                  type="text"
                  name="last_name"
                  placeholder="Last name"
                  value={form.last_name}
                  onChange={handleChange}
                  autoComplete="family-name"
                />
              </div>
            </div>

            <div className="sp-field">
              <label htmlFor="register-username">Username *</label>
              <input
                id="register-username"
                type="text"
                name="username"
                placeholder="Choose a username"
                value={form.username}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </div>

            <div className="sp-field">
              <label htmlFor="email">Email address *</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="sp-field">
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                autoComplete="tel"
              />
            </div>

            <div className="sp-field">
              <label htmlFor="register-password">Password *</label>

              <div className="sp-password">
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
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

              {form.password && (
                <div className="sp-strength">
                  <div className="sp-strength-track">
                    <div
                      style={{
                        width: `${strength * 20}%`,
                        background: strengthColor,
                      }}
                    />
                  </div>

                  <small style={{ color: strengthColor }}>
                    Password strength: {strengthLabel}
                  </small>
                </div>
              )}
            </div>

            <div className="sp-field">
              <label htmlFor="confirm-password">
                Confirm password *
              </label>

              <input
                id="confirm-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            <button
              type="submit"
              className="sp-submit"
              disabled={loading}
            >
              {loading && <span className="sp-spinner" />}

              {loading
                ? 'Creating account...'
                : `Create ${role === 'STUDENT'
                    ? 'student'
                    : 'recruiter'} account →`}
            </button>

          </form>

          <div className="sp-auth-footer">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </div>

        </div>
      </main>
    </div>
  );
}
