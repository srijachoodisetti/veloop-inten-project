import React, { useState, useEffect, useCallback } from 'react';
import type { User } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/auth';
import type { FirestoreUserProfile } from '../types/user';
import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle as googleSignInPopup,
  signInWithGoogleMobileRedirect,
  checkRedirectResult,
  logout as authLogout,
  resetUserPassword,
} from '../services/authService';
import {
  getUserProfile,
  createInitialUserProfile,
  subscribeToProfile,
} from '../services/userService';
import { AuthContext } from './authContextDefinition';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<FirestoreUserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync profile when user changes
  const fetchProfile = useCallback(async (user: User) => {
    try {
      let profile = await getUserProfile(user.uid);
      if (!profile) {
        const isGoogle = user.providerData.some((p) => p.providerId === 'google.com');
        profile = await createInitialUserProfile(
          user.uid,
          user.email,
          user.displayName,
          user.photoURL,
          isGoogle ? 'google.com' : 'password'
        );
      }
      setUserProfile(profile);
    } catch (err) {
      console.warn('Error fetching or creating user profile document:', err);
    }
  }, []);

  const refreshUserProfile = useCallback(async () => {
    if (currentUser) {
      await fetchProfile(currentUser);
    }
  }, [currentUser, fetchProfile]);

  // Handle redirect result from mobile Google sign-in
  useEffect(() => {
    checkRedirectResult()
      .then(async (cred) => {
        if (cred && cred.user) {
          await fetchProfile(cred.user);
        }
      })
      .catch((err) => {
        console.warn('Redirect result resolution:', err);
      });
  }, [fetchProfile]);

  // Real-time listener for Auth state
  useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = null;
      }

      setCurrentUser(user);
      // Immediately unblock UI - Firebase auth resolves cached state in < 50ms
      setLoading(false);

      if (user) {
        // Fetch and subscribe to profile in background without delaying page load
        fetchProfile(user);

        // Listen for live updates to the user profile
        unsubscribeProfile = subscribeToProfile(user.uid, (updated) => {
          if (updated) {
            setUserProfile(updated);
          }
        });
      } else {
        setUserProfile(null);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, [fetchProfile]);

  const signUp = async (name: string, email: string, password: string) => {
    const cred = await signUpWithEmail(name, email, password);
    if (cred.user) {
      await createInitialUserProfile(
        cred.user.uid,
        cred.user.email,
        name.trim(),
        null,
        'password'
      );
      await fetchProfile(cred.user);
    }
  };

  const signIn = async (email: string, password: string) => {
    const cred = await signInWithEmail(email, password);
    if (cred.user) {
      await fetchProfile(cred.user);
    }
  };

  const signInWithGoogle = async () => {
    try {
      const cred = await googleSignInPopup();
      if (cred.user) {
        await fetchProfile(cred.user);
      }
    } catch (err) {
      // Fallback for mobile devices where popup might be blocked
      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      if (isMobile) {
        await signInWithGoogleMobileRedirect();
      } else {
        throw err;
      }
    }
  };

  const signOut = async () => {
    await authLogout();
    setCurrentUser(null);
    setUserProfile(null);
  };

  const resetPassword = async (email: string) => {
    await resetUserPassword(email);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
        loading,
        isAuthenticated: Boolean(currentUser),
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
        resetPassword,
        refreshUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
