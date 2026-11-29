import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin SDK on the server (credentials remain exclusively on the server)
admin.initializeApp();
const db = admin.firestore();

const MAX_DAILY_GAME_XP = 500;

interface SubmitGamePayload {
  gameId: string;
  gameTitle: string;
  score: number;
  durationSeconds: number;
}

/**
 * Validates and records game sessions on the server side using the Firebase Admin SDK.
 * Prevents client-side manipulation of XP totals and enforces daily caps deterministically.
 */
export const submitGameSession = functions.https.onCall(
  async (request: functions.https.CallableRequest<SubmitGamePayload>) => {
    // 1. Verify Authentication
    if (!request.auth) {
      throw new functions.https.HttpsError(
        'unauthenticated',
        'Authentication required to record game sessions.'
      );
    }

    const uid = request.auth.uid;
    const { gameId, gameTitle, score, durationSeconds } = request.data;

    if (!gameId || typeof score !== 'number' || score < 0) {
      throw new functions.https.HttpsError(
        'invalid-argument',
        'Invalid game session parameters.'
      );
    }

    // 2. Validate maximum possible score / duration per game
    let calculatedXP = 0;
    if (gameId === 'quick-tap') {
      if (durationSeconds < 18 || durationSeconds > 25) {
        throw new functions.https.HttpsError('out-of-range', 'Invalid session duration.');
      }
      if (score < 30) calculatedXP = 30;
      else if (score < 60) calculatedXP = 75;
      else if (score < 90) calculatedXP = 110;
      else calculatedXP = 150;
    } else if (gameId === 'memory-match') {
      if (score <= 8) calculatedXP = 140;
      else if (score <= 12) calculatedXP = 110;
      else if (score <= 16) calculatedXP = 85;
      else calculatedXP = 60;
    } else if (gameId === 'speed-reaction') {
      if (score < 100) calculatedXP = 30; // anti-cheat / impossible human reaction
      else if (score < 250) calculatedXP = 130;
      else if (score < 350) calculatedXP = 100;
      else calculatedXP = 70;
    } else if (gameId === 'brain-quiz') {
      calculatedXP = Math.min(150, score * 30);
    } else if (gameId === 'number-sequence') {
      calculatedXP = Math.min(150, score * 30);
    } else {
      calculatedXP = 50;
    }

    // 3. Atomically check daily cap & increment user's totalXP in Firestore
    const userRef = db.collection('users').doc(uid);
    const today = new Date().toISOString().slice(0, 10);

    const result = await db.runTransaction(async (transaction) => {
      const userDoc = await transaction.get(userRef);
      if (!userDoc.exists) {
        throw new functions.https.HttpsError('not-found', 'User profile not found.');
      }

      const userData = userDoc.data() || {};
      const lastGameDate = userData.lastGameDate || '';
      const currentDailyXP = lastGameDate === today ? (userData.dailyGameXP || 0) : 0;

      let awardedXP: number;
      let hitCap = false;

      if (currentDailyXP >= MAX_DAILY_GAME_XP) {
        awardedXP = 0;
        hitCap = true;
      } else if (currentDailyXP + calculatedXP > MAX_DAILY_GAME_XP) {
        awardedXP = Math.max(0, MAX_DAILY_GAME_XP - currentDailyXP);
        hitCap = true;
      } else {
        awardedXP = calculatedXP;
      }

      const newTotalXP = (userData.totalXP || 0) + awardedXP;
      let newLevel = userData.currentLevel || 1;

      // Recalculate level
      const thresholds = [1000, 2500, 5000, 8000, 12000, 17000, 23000, 30000];
      for (let i = 0; i < thresholds.length; i++) {
        if (newTotalXP >= thresholds[i] && i + 2 > newLevel) {
          newLevel = i + 2;
        }
      }

      transaction.update(userRef, {
        totalXP: newTotalXP,
        currentLevel: newLevel,
        dailyGameXP: currentDailyXP + awardedXP,
        lastGameDate: today,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      // Record session document
      const sessionRef = userRef.collection('gameSessions').doc();
      transaction.set(sessionRef, {
        gameId,
        gameTitle,
        score,
        xpAwarded: awardedXP,
        verifiedOnServer: true,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      return {
        awardedXP,
        totalXP: newTotalXP,
        level: newLevel,
        hitDailyCap: hitCap,
      };
    });

    return result;
  }
);
