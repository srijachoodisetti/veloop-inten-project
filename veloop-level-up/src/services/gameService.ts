import {
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/firestore';
import type { GameSessionRecord } from '../types/user';

export const saveGameSessionToFirestore = async (
  uid: string,
  session: Omit<GameSessionRecord, 'id' | 'timestamp'>
): Promise<string> => {
  const sessionId = `session-${Date.now()}`;
  const sessionRef = doc(db, 'users', uid, 'gameSessions', sessionId);

  await setDoc(sessionRef, {
    ...session,
    id: sessionId,
    timestamp: new Date().toISOString(),
    createdAt: serverTimestamp(),
  });

  return sessionId;
};

export const getUserGameSessions = async (
  uid: string,
  maxRecords: number = 20
): Promise<GameSessionRecord[]> => {
  try {
    const sessionsRef = collection(db, 'users', uid, 'gameSessions');
    const q = query(sessionsRef, orderBy('createdAt', 'desc'), limit(maxRecords));
    const querySnapshot = await getDocs(q);

    const records: GameSessionRecord[] = [];
    querySnapshot.forEach((docSnap) => {
      records.push(docSnap.data() as GameSessionRecord);
    });

    return records;
  } catch (e) {
    console.warn('Could not fetch user game sessions from Firestore:', e);
    return [];
  }
};
