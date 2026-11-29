import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  type User,
  type UserCredential,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase/auth';

/**
 * Translates Firebase auth error codes into clean, beginner-friendly messages.
 * Does not expose raw internal technical errors to the user.
 */
export const mapAuthError = (err: unknown): string => {
  if (!err || typeof err !== 'object') return 'An unexpected error occurred. Please try again.';

  const code = 'code' in err ? String((err as { code: unknown }).code) : '';

  switch (code) {
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email address or password. Please verify and try again.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email address. Please sign in instead.';
    case 'auth/invalid-email':
      return 'Please provide a valid email address.';
    case 'auth/weak-password':
      return 'Password must be at least 8 characters long.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Please allow popups or use email sign-in.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in was closed before completing. Please try again.';
    case 'auth/too-many-requests':
      return 'Too many unsuccessful attempts. Access has been temporarily restricted for security. Please try again shortly.';
    case 'auth/network-request-failed':
      return 'Network connection issue. Please check your internet connection.';
    case 'auth/requires-recent-login':
      return 'This action requires recent authentication. Please sign out and sign back in.';
    default:
      return 'Authentication could not be completed. Please try again.';
  }
};

/**
 * Register a new user with email and password
 */
export const signUpWithEmail = async (
  name: string,
  email: string,
  password: string
): Promise<UserCredential> => {
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);

  // Update Firebase Auth profile display name
  if (credential.user) {
    await updateProfile(credential.user, {
      displayName: name.trim(),
    });

    // Send verification email
    try {
      await sendEmailVerification(credential.user);
    } catch (e) {
      console.warn('Email verification send issue:', e);
    }
  }

  return credential;
};

/**
 * Sign in with email and password
 */
export const signInWithEmail = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  return await signInWithEmailAndPassword(auth, email.trim(), password);
};

/**
 * Sign in with Google (Popup method for desktop)
 */
export const signInWithGoogle = async (): Promise<UserCredential> => {
  return await signInWithPopup(auth, googleProvider);
};

/**
 * Mobile fallback: redirect sign in
 */
export const signInWithGoogleMobileRedirect = async (): Promise<void> => {
  await signInWithRedirect(auth, googleProvider);
};

/**
 * Check for pending redirect result on app reload
 */
export const checkRedirectResult = async (): Promise<UserCredential | null> => {
  try {
    return await getRedirectResult(auth);
  } catch (err) {
    console.warn('Google redirect result check:', err);
    return null;
  }
};

/**
 * Send password reset email
 */
export const resetUserPassword = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email.trim());
};

/**
 * Send verification email to currently signed in user
 */
export const resendVerificationEmail = async (user: User): Promise<void> => {
  await sendEmailVerification(user);
};

/**
 * Sign out user
 */
export const logout = async (): Promise<void> => {
  await signOut(auth);
};
