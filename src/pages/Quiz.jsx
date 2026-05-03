import { useState, useEffect } from 'react';
import Button from '../components/UI/Button';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { quizCategories, quizQuestions } from '../data/quizQuestions';
import { saveQuizScore, getLeaderboard } from '../services/firestore';
import './Quiz.css';

export default function Quiz() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const { user } = useAuth();
  const { completeSection, setQuizScore } = useProgress();

  const filteredQuestions = selectedCategory
    ? quizQuestions.filter((q) => q.category === selectedCategory)
    : [];

  useEffect(() => {
    getLeaderboard().then(setLeaderboard).catch(() => {});
  }, [finished]);

  const handleSelect = (index) => {
    if (showAnswer) return;
    setSelected(index);
    setShowAnswer(true);
    if (index === filteredQuestions[currentQ].correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQ < filteredQuestions.length - 1) {
      setCurrentQ((prev) => prev + 1);
      setSelected(null);
      setShowAnswer(false);
    } else {
      setFinished(true);
      const finalScore = selected === filteredQuestions[currentQ].correctIndex ? score + 1 : score;
      const total = filteredQuestions.length;

      // Adjust score if last question was just answered correctly
      const actualScore = showAnswer && selected === filteredQuestions[currentQ].correctIndex ? score : score;
      
      completeSection(`quiz-${selectedCategory}`);
      setQuizScore(selectedCategory, actualScore, total);

      if (user) {
        saveQuizScore(user.uid, user.displayName, selectedCategory, actualScore, total);
      }
    }
  };

  const resetQuiz = () => {
    setSelectedCategory(null);
    setCurrentQ(0);
    setSelected(null);
    setShowAnswer(false);
    setScore(0);
    setFinished(false);
  };

  const startCategory = (catId) => {
    setSelectedCategory(catId);
    setCurrentQ(0);
    setSelected(null);
    setShowAnswer(false);
    setScore(0);
    setFinished(false);
  };

  // Category Selection
  if (!selectedCategory) {
    return (
      <div className="page quiz-page">
        <div className="container">
          <div className="quiz-header animate-fade-in-up">
            <h1 className="section-title">🎮 Quiz Mode</h1>
            <p className="section-subtitle">
              Test your knowledge about Indian elections. Choose a category to begin!
            </p>
          </div>

          <div className="quiz-categories">
            {quizCategories.map((cat, i) => (
              <button
                key={cat.id}
                className={`quiz-category-card animate-fade-in-up delay-${i + 1}`}
                onClick={() => startCategory(cat.id)}
                style={{ '--cat-color': cat.color }}
                id={`quiz-cat-${cat.id}`}
              >
                <span className="quiz-cat-icon">{cat.icon}</span>
                <h3>{cat.title}</h3>
                <p>{quizQuestions.filter((q) => q.category === cat.id).length} Questions</p>
              </button>
            ))}
          </div>

          <div className="leaderboard-toggle">
            <Button
              variant="ghost"
              onClick={() => setShowLeaderboard(!showLeaderboard)}
              icon="🏆"
              id="toggle-leaderboard-btn"
            >
              {showLeaderboard ? 'Hide Leaderboard' : 'Show Leaderboard'}
            </Button>
          </div>

          {showLeaderboard && (
            <div className="leaderboard animate-fade-in-up" id="leaderboard">
              <h3>🏆 Leaderboard</h3>
              {leaderboard.length === 0 ? (
                <p className="leaderboard-empty">No scores yet. Be the first to take a quiz!</p>
              ) : (
                <table className="leaderboard-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Player</th>
                      <th>Category</th>
                      <th>Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((entry, i) => (
                      <tr key={entry.id}>
                        <td className="rank">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td>
                        <td>{entry.userName}</td>
                        <td>{entry.category}</td>
                        <td><strong>{entry.percentage}%</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Finished
  if (finished) {
    const total = filteredQuestions.length;
    const percentage = Math.round((score / total) * 100);
    const emoji = percentage >= 80 ? '🏆' : percentage >= 60 ? '👏' : percentage >= 40 ? '📚' : '💪';
    const message = percentage >= 80
      ? "Excellent! You're an election expert!"
      : percentage >= 60
      ? "Good job! You know your elections well."
      : percentage >= 40
      ? "Not bad! Review the guide to learn more."
      : "Keep learning! Check out our guides to improve.";

    return (
      <div className="page quiz-page">
        <div className="container">
          <div className="quiz-result animate-bounce-in" id="quiz-result">
            <div className="result-emoji">{emoji}</div>
            <h2 className="result-score">{score} / {total}</h2>
            <div className="result-ring">
              <svg viewBox="0 0 100 100" className="result-ring-svg">
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border)" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke={percentage >= 60 ? 'var(--secondary)' : 'var(--primary)'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${percentage * 2.64} ${264 - percentage * 2.64}`}
                  strokeDashoffset="66"
                  className="result-ring-progress"
                />
              </svg>
              <span className="result-ring-text">{percentage}%</span>
            </div>
            <p className="result-message-text">{message}</p>
            <div className="result-buttons">
              <Button variant="primary" onClick={() => startCategory(selectedCategory)} icon="🔄" id="retry-quiz-btn">
                Try Again
              </Button>
              <Button variant="ghost" onClick={resetQuiz} id="back-categories-btn">
                All Categories
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz in progress
  const question = filteredQuestions[currentQ];
  const category = quizCategories.find((c) => c.id === selectedCategory);

  return (
    <div className="page quiz-page">
      <div className="container">
        <div className="quiz-active" id="quiz-active">
          <div className="quiz-top-bar">
            <button className="quiz-back" onClick={resetQuiz}>← Back</button>
            <span className="quiz-cat-label" style={{ color: category?.color }}>
              {category?.icon} {category?.title}
            </span>
            <span className="quiz-progress-text">
              {currentQ + 1} / {filteredQuestions.length}
            </span>
          </div>

          <div className="quiz-progress-bar">
            <div
              className="quiz-progress-fill"
              style={{ width: `${((currentQ + 1) / filteredQuestions.length) * 100}%` }}
            />
          </div>

          <div className="quiz-question-card animate-fade-in" key={question.id}>
            <h2 className="quiz-question">{question.question}</h2>

            <div className="quiz-options">
              {question.options.map((option, i) => {
                let cls = 'quiz-option';
                if (showAnswer) {
                  if (i === question.correctIndex) cls += ' correct';
                  else if (i === selected) cls += ' wrong';
                }
                if (i === selected && !showAnswer) cls += ' selected';

                return (
                  <button
                    key={i}
                    className={cls}
                    onClick={() => handleSelect(i)}
                    disabled={showAnswer}
                    id={`option-${i}`}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                    <span className="option-text">{option}</span>
                    {showAnswer && i === question.correctIndex && <span className="option-check">✓</span>}
                    {showAnswer && i === selected && i !== question.correctIndex && <span className="option-cross">✗</span>}
                  </button>
                );
              })}
            </div>

            {showAnswer && (
              <div className="quiz-explanation animate-fade-in-up">
                <span className="explanation-icon">💡</span>
                <p>{question.explanation}</p>
              </div>
            )}

            {showAnswer && (
              <div className="quiz-next-wrapper">
                <Button variant="primary" onClick={nextQuestion} id="next-question-btn">
                  {currentQ < filteredQuestions.length - 1 ? 'Next Question →' : 'See Results 🎯'}
                </Button>
              </div>
            )}
          </div>

          <div className="quiz-score-live">
            Score: <strong>{score}</strong> / {currentQ + (showAnswer ? 1 : 0)}
          </div>
        </div>
      </div>
    </div>
  );
}
