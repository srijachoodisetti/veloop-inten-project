import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import GoogleSignInButton from '../components/auth/GoogleSignInButton';
import { mapAuthError } from '../services/authService';
import { Eye, EyeOff, LogIn, AlertCircle, ArrowLeft } from 'lucide-react';
import LoginWelcomeOverlay from '../components/dashboard/LoginWelcomeOverlay';

export const LoginPage: React.FC = () => {
  const { signIn, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showLoginAnimation, setShowLoginAnimation] = useState(false);

  // If already authenticated and not currently playing login intro, redirect to dashboard
  React.useEffect(() => {
    if (isAuthenticated && !showLoginAnimation) {
      const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/Lvl-Dashboard';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, showLoginAnimation, navigate, location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password) {
      setErrorMessage('Please enter both your email and password.');
      return;
    }

    try {
      setLoading(true);
      await signIn(email, password);
      // Trigger the premium post-login video animation
      setShowLoginAnimation(true);
    } catch (err) {
      setErrorMessage(mapAuthError(err));
      setLoading(false);
    }
  };

  // If login was successful, render the premium post-login video animation
  if (showLoginAnimation) {
    const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/Lvl-Dashboard';
    return (
      <LoginWelcomeOverlay
        onComplete={() => {
          navigate(from, { replace: true });
        }}
      />
    );
  }

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-3"
      style={{ backgroundColor: '#161827' }}
    >
      <div
        className="veloop-card p-4 p-sm-5 rounded-4 border border-subtle shadow-2xl w-100"
        style={{ maxWidth: '440px' }}
      >
        {/* Back to Basic Dashboard */}
        <div className="mb-3 text-start">
          <Link
            to="/"
            className="text-secondary small text-decoration-none d-inline-flex align-items-center gap-1 hover-white"
            style={{ fontSize: '0.78rem' }}
          >
            <ArrowLeft size={14} /> Back to Basic Dashboard
          </Link>
        </div>

        {/* Brand Header */}
        <div className="text-center mb-4">
          <div
            className="d-inline-flex align-items-center justify-content-center mb-3 rounded-3"
            style={{
              width: 52,
              height: 52,
              background: 'rgba(245, 184, 61, 0.1)',
              border: '1px solid rgba(245, 184, 61, 0.3)',
            }}
          >
            <span className="fw-bold text-gold fs-3">V</span>
          </div>
          <h3 className="text-white fw-bold mb-1">Sign In to VELOOP</h3>
          <p className="text-secondary small mb-0">
            Access your verified rewards dashboard and tier journey.
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="alert alert-danger d-flex align-items-start gap-2 py-2 px-3 rounded-3 small mb-3" role="alert">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Google Sign-in */}
        <GoogleSignInButton
          onSuccess={() => setShowLoginAnimation(true)}
          onError={(msg) => setErrorMessage(msg)}
        />

        {/* Divider */}
        <div className="d-flex align-items-center my-4">
          <hr className="flex-grow-1 border-secondary opacity-25 my-0" />
          <span className="px-3 text-secondary small text-uppercase" style={{ fontSize: '0.72rem' }}>
            or with email
          </span>
          <hr className="flex-grow-1 border-secondary opacity-25 my-0" />
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="text-secondary small d-block mb-1 fw-medium" htmlFor="login-email">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              className="form-control bg-surface text-white border-subtle rounded-3 py-2"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="mb-3">
            <div className="d-flex align-items-center justify-content-between mb-1">
              <label className="text-secondary small fw-medium mb-0" htmlFor="login-password">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-warning small text-decoration-none"
                style={{ fontSize: '0.78rem' }}
              >
                Forgot password?
              </Link>
            </div>
            <div className="position-relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="form-control bg-surface text-white border-subtle rounded-3 py-2 pe-5"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="btn btn-sm btn-icon-only position-absolute top-50 end-0 translate-middle-y me-2 text-secondary"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 py-2 fw-semibold text-dark rounded-3 d-flex align-items-center justify-content-center gap-2 mt-4"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" />
            ) : (
              <>
                <LogIn size={16} /> Sign In
              </>
            )}
          </button>
        </form>

        {/* Register link */}
        <div className="text-center mt-4 pt-2 border-top border-dark">
          <span className="text-secondary small">
            Don't have an account?{' '}
            <Link to="/register" className="text-warning fw-semibold text-decoration-none">
              Create an account
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
