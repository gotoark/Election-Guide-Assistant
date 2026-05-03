import { db } from '../config/firebase';
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';

// Save quiz score
export const saveQuizScore = async (userId, userName, category, score, total) => {
  try {
    const docRef = doc(db, 'quizScores', `${userId}_${category}`);
    await setDoc(docRef, {
      userId,
      userName: userName || 'Anonymous',
      category,
      score,
      total,
      percentage: Math.round((score / total) * 100),
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } catch (error) {
    console.error('Error saving quiz score:', error);
  }
};

// Get user progress
export const getUserProgress = async (userId) => {
  try {
    const docRef = doc(db, 'userProgress', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
    return { completedSections: [], quizScores: {} };
  } catch (error) {
    console.error('Error getting user progress:', error);
    return { completedSections: [], quizScores: {} };
  }
};

// Update section completion
export const updateSectionComplete = async (userId, section) => {
  try {
    const docRef = doc(db, 'userProgress', userId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      const completedSections = data.completedSections || [];
      if (!completedSections.includes(section)) {
        completedSections.push(section);
        await updateDoc(docRef, { completedSections, updatedAt: serverTimestamp() });
      }
    } else {
      await setDoc(docRef, {
        completedSections: [section],
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    console.error('Error updating section:', error);
  }
};

// Get leaderboard (top 10 overall)
export const getLeaderboard = async () => {
  try {
    const q = query(
      collection(db, 'quizScores'),
      orderBy('percentage', 'desc'),
      limit(10)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting leaderboard:', error);
    return [];
  }
};
