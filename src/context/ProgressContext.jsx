import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { getUserProgress, updateSectionComplete } from '../services/firestore';

const ProgressContext = createContext(null);

const ALL_SECTIONS = ['timeline', 'voteguide', 'eligibility', 'quiz-timeline', 'quiz-voting', 'quiz-eligibility', 'quiz-general'];

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [completedSections, setCompletedSections] = useState(() => {
    const saved = localStorage.getItem('ega-progress');
    return saved ? JSON.parse(saved) : [];
  });
  const [quizScores, setQuizScores] = useState(() => {
    const saved = localStorage.getItem('ega-quiz-scores');
    return saved ? JSON.parse(saved) : {};
  });

  // Sync with Firestore when user logs in
  useEffect(() => {
    if (user) {
      getUserProgress(user.uid).then((data) => {
        if (data.completedSections && data.completedSections.length > 0) {
          setCompletedSections((prev) => {
            const merged = [...new Set([...prev, ...data.completedSections])];
            localStorage.setItem('ega-progress', JSON.stringify(merged));
            return merged;
          });
        }
      });
    }
  }, [user]);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('ega-progress', JSON.stringify(completedSections));
  }, [completedSections]);

  useEffect(() => {
    localStorage.setItem('ega-quiz-scores', JSON.stringify(quizScores));
  }, [quizScores]);

  const completeSection = useCallback((section) => {
    setCompletedSections((prev) => {
      if (prev.includes(section)) return prev;
      return [...prev, section];
    });
    if (user) {
      updateSectionComplete(user.uid, section);
    }
  }, [user]);

  const setQuizScore = useCallback((category, score, total) => {
    setQuizScores((prev) => ({
      ...prev,
      [category]: { score, total, percentage: Math.round((score / total) * 100) },
    }));
  }, []);

  const progressPercentage = Math.round((completedSections.length / ALL_SECTIONS.length) * 100);

  return (
    <ProgressContext.Provider value={{
      completedSections,
      quizScores,
      completeSection,
      setQuizScore,
      progressPercentage,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
};
