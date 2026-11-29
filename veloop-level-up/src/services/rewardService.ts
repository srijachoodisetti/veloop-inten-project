import {
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/firestore';
import type { RedemptionRecord } from '../types/dashboard';

export const saveRewardRedemptionToFirestore = async (
  uid: string,
  redemption: RedemptionRecord
): Promise<void> => {
  const redRef = doc(db, 'users', uid, 'rewards', redemption.id);
  await setDoc(redRef, {
    ...redemption,
    createdAt: serverTimestamp(),
  });
};

export const getUserRedemptionsFromFirestore = async (
  uid: string
): Promise<RedemptionRecord[]> => {
  try {
    const redColRef = collection(db, 'users', uid, 'rewards');
    const q = query(redColRef, orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);

    const records: RedemptionRecord[] = [];
    snap.forEach((docSnap) => {
      records.push(docSnap.data() as RedemptionRecord);
    });

    return records;
  } catch (err) {
    console.warn('Could not fetch user redemptions from Firestore:', err);
    return [];
  }
};
