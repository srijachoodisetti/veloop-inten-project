import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const [timedOut, setTimedOut] = useState(false);

  // Fast safety timeout: never block UI for more than 400ms on reload
  useEffect(() => {
    const timer = setTimeout(() => {
      setTimedOut(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  if (loading && !timedOut) {
    return (
      <div
        className="d-flex flex-column align-items-center justify-content-center min-vh-100"
        style={{ backgroundColor: '#161827' }}
      >
        <div
          className="d-flex align-items-center justify-content-center mb-3 rounded-3"
          style={{
            width: 48,
            height: 48,
            background: 'rgba(245, 184, 61, 0.1)',
            border: '1px solid rgba(245, 184, 61, 0.3)',
          }}
        >
          <span className="fw-bold text-gold fs-4">V</span>
        </div>
        <div className="spinner-border text-warning spinner-border-sm" role="status" />
      </div>
    );
  }

  if (!isAuthenticated && (!loading || timedOut)) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
