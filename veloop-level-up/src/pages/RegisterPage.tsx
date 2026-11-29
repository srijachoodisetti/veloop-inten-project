import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import GoogleSignInButton from '../components/auth/GoogleSignInButton';
import { mapAuthError } from '../services/authService';
import { Eye, EyeOff, UserPlus, AlertCircle, CircleCheck, ArrowLeft } from 'lucide-react';
import LoginWelcomeOverlay from '../components/dashboard/LoginWelcomeOverlay';

export const RegisterPage: React.FC = () => {
  const { signUp, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showLoginAnimation, setShowLoginAnimation] = useState(false);

  React.useEffect(() => {
    if (isAuthenticated && !showLoginAnimation) {
      navigate('/Lvl-Dashboard', { replace: true });
    }
  }, [isAuthenticated, showLoginAnimation, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // Validations
    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter.');
      return;
    }
    if (!agreeTerms) {
      setErrorMessage('Please accept the VELOOP Rewards terms of service.');
      return;
    }

    try {
      setLoading(true);
      await signUp(name, email, password);
      setShowLoginAnimation(true);
    } catch (err) {
      setErrorMessage(mapAuthError(err));
      setLoading(false);
    }
  };

  if (showLoginAnimation) {
    return (
      <LoginWelcomeOverlay
        onComplete={() => {
          navigate('/Lvl-Dashboard', { replace: true });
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
        style={{ maxWidth: '460px' }}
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
          <h3 className="text-white fw-bold mb-1">Create VELOOP Account</h3>
          <p className="text-secondary small mb-0">
            Join the loyalty program to earn verified simulated XP and perks.
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="alert alert-danger d-flex align-items-start gap-2 py-2 px-3 rounded-3 small mb-3" role="alert">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Success Alert */}
        {successMessage && (
          <div className="alert alert-success d-flex align-items-start gap-2 py-2 px-3 rounded-3 small mb-3" role="alert">
            <CircleCheck size={16} className="mt-0.5 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Google Sign-in */}
        <GoogleSignInButton
          onSuccess={() => navigate('/Lvl-Dashboard', { replace: true })}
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

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="text-secondary small d-block mb-1 fw-medium" htmlFor="reg-name">
              Full Name <span className="text-danger">*</span>
            </label>
            <input
              id="reg-name"
              type="text"
              className="form-control bg-surface text-white border-subtle rounded-3 py-2"
              placeholder="e.g. Alex Morgan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="text-secondary small d-block mb-1 fw-medium" htmlFor="reg-email">
              Email Address <span className="text-danger">*</span>
            </label>
            <input
              id="reg-email"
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
            <label className="text-secondary small d-block mb-1 fw-medium" htmlFor="reg-password">
              Password (min. 8 characters) <span className="text-danger">*</span>
            </label>
            <div className="position-relative">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                className="form-control bg-surface text-white border-subtle rounded-3 py-2 pe-5"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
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

          <div className="mb-3">
            <label className="text-secondary small d-block mb-1 fw-medium" htmlFor="reg-confirm">
              Confirm Password <span className="text-danger">*</span>
            </label>
            <input
              id="reg-confirm"
              type={showPassword ? 'text' : 'password'}
              className="form-control bg-surface text-white border-subtle rounded-3 py-2"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>

          <div className="form-check mb-4">
            <input
              className="form-check-input bg-surface border-subtle"
              type="checkbox"
              id="termsCheck"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              required
            />
            <label className="form-check-label text-secondary small" htmlFor="termsCheck">
              I agree to the VELOOP Rewards simulated platform terms and privacy guidelines.
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 py-2 fw-semibold text-dark rounded-3 d-flex align-items-center justify-content-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" />
            ) : (
              <>
                <UserPlus size={16} /> Create Account
              </>
            )}
          </button>
        </form>

        {/* Login link */}
        <div className="text-center mt-4 pt-2 border-top border-dark">
          <span className="text-secondary small">
            Already have an account?{' '}
            <Link to="/login" className="text-warning fw-semibold text-decoration-none">
              Sign In
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
