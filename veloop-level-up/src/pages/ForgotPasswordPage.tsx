import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { mapAuthError } from '../services/authService';
import { Mail, ArrowLeft, AlertCircle, CircleCheck } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!email.trim()) {
      setErrorMessage('Please enter your account email address.');
      return;
    }

    try {
      setLoading(true);
      await resetPassword(email);
      setSuccessMessage('Password reset email sent! Please check your inbox for instructions.');
    } catch (err) {
      setErrorMessage(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-3"
      style={{ backgroundColor: '#161827' }}
    >
      <div
        className="veloop-card p-4 p-sm-5 rounded-4 border border-subtle shadow-2xl w-100"
        style={{ maxWidth: '440px' }}
      >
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
          <h3 className="text-white fw-bold mb-1">Reset Password</h3>
          <p className="text-secondary small mb-0">
            Enter your email to receive a secure password reset link.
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

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="text-secondary small d-block mb-1 fw-medium" htmlFor="reset-email">
              Account Email Address
            </label>
            <input
              id="reset-email"
              type="email"
              className="form-control bg-surface text-white border-subtle rounded-3 py-2"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 py-2 fw-semibold text-dark rounded-3 d-flex align-items-center justify-content-center gap-2 mb-3"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" />
            ) : (
              <>
                <Mail size={16} /> Send Reset Link
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-3 pt-3 border-top border-dark">
          <Link
            to="/login"
            className="text-secondary small text-decoration-none d-inline-flex align-items-center gap-1 hover-white"
          >
            <ArrowLeft size={14} /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
