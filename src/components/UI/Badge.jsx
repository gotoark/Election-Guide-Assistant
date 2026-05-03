import { useState } from 'react';
import './UI.css';

export default function Badge({ userName }) {
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const text = `🗳️ I just completed the Election Guide Assistant and I'm ready to vote! 🇮🇳 #ElectionReady #VoteIndia`;
    if (navigator.share) {
      try {
        await navigator.share({ text, title: "I'm Ready to Vote!" });
        setShared(true);
      } catch (e) {
        // User cancelled share
      }
    } else {
      await navigator.clipboard.writeText(text);
      setShared(true);
      setTimeout(() => setShared(false), 3000);
    }
  };

  return (
    <div className="badge-card animate-bounce-in" id="share-badge">
      <div className="badge-visual">
        <div className="badge-ring">
          <div className="badge-inner">
            <span className="badge-emoji">🗳️</span>
          </div>
        </div>
        <div className="badge-glow" />
      </div>
      <h3 className="badge-title">🎉 You're Ready to Vote!</h3>
      <p className="badge-name">{userName || 'Voter'}</p>
      <p className="badge-subtitle">Election Guide Completed</p>
      <button className="badge-share-btn" onClick={handleShare}>
        {shared ? '✅ Copied!' : '📤 Share Badge'}
      </button>
    </div>
  );
}
