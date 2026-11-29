import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/firestore';
import type { FirestoreUserProfile } from '../types/user';
import type { ActivityRecord } from '../types/dashboard';

export const getUserProfile = async (uid: string): Promise<FirestoreUserProfile | null> => {
  try {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data() as FirestoreUserProfile;
    }
    return null;
  } catch (err) {
    console.warn('Error fetching user profile:', err);
    return null;
  }
};

export const createInitialUserProfile = async (
  uid: string,
  email: string | null,
  displayName: string | null,
  photoURL: string | null,
  provider: 'password' | 'google.com'
): Promise<FirestoreUserProfile> => {
  const userRef = doc(db, 'users', uid);
  const existing = await getDoc(userRef);

  if (existing.exists()) {
    return existing.data() as FirestoreUserProfile;
  }

  const now = new Date().toISOString();
  const memberId = `VEL-${uid.substring(0, 6).toUpperCase()}`;

  const initialProfile: FirestoreUserProfile = {
    uid,
    displayName: displayName || (email ? email.split('@')[0] : 'Rewards Member'),
    email: email || '',
    photoURL: photoURL || null,
    provider,
    createdAt: now,
    updatedAt: now,
    emailVerified: false,
    currentLevel: 4,
    totalXP: 6420,
    veBalance: 750,
    profileCompleted: Boolean(displayName),
    role: 'Rewards Member',
    preferredCurrency: 'USD ($)',
    memberId,
  };

  await setDoc(userRef, {
    ...initialProfile,
    serverCreatedAt: serverTimestamp(),
    serverUpdatedAt: serverTimestamp(),
  });

  return initialProfile;
};

export const updateUserProfileData = async (
  uid: string,
  updates: Partial<FirestoreUserProfile>
): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
    serverUpdatedAt: serverTimestamp(),
  });
};

export const saveActivityRecordToFirestore = async (
  uid: string,
  activity: ActivityRecord
): Promise<void> => {
  try {
    const actRef = doc(db, 'users', uid, 'activities', activity.id);
    await setDoc(actRef, {
      ...activity,
      serverCreatedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Failed to save activity record to Firestore:', err);
  }
};

export const getUserActivitiesFromFirestore = async (
  uid: string,
  maxRecords: number = 30
): Promise<ActivityRecord[]> => {
  try {
    const actColRef = collection(db, 'users', uid, 'activities');
    const q = query(actColRef, orderBy('serverCreatedAt', 'desc'), limit(maxRecords));
    const snap = await getDocs(q);

    const records: ActivityRecord[] = [];
    snap.forEach((docSnap) => {
      records.push(docSnap.data() as ActivityRecord);
    });

    return records;
  } catch (err) {
    console.warn('Could not fetch user activities from Firestore:', err);
    return [];
  }
};

export const subscribeToProfile = (
  uid: string,
  onUpdate: (profile: FirestoreUserProfile | null) => void
) => {
  const userRef = doc(db, 'users', uid);
  return onSnapshot(
    userRef,
    (docSnap) => {
      if (docSnap.exists()) {
        onUpdate(docSnap.data() as FirestoreUserProfile);
      } else {
        onUpdate(null);
      }
    },
    (err) => {
      console.warn('Profile snapshot subscription warning:', err);
    }
  );
};
