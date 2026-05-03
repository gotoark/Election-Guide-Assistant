import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import ProgressBar from '../components/UI/ProgressBar';
import Accordion from '../components/UI/Accordion';
import Badge from '../components/UI/Badge';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { faqData } from '../data/faq';
import { requestNotificationPermission, scheduleReminder } from '../services/messaging';
import './Home.css';

const features = [
  { icon: '📊', title: 'Election Timeline', subtitle: 'Explore the complete election process from announcement to results', path: '/timeline', color: '#FF9933' },
  { icon: '🧾', title: 'Step-by-Step Voting Guide', subtitle: 'Learn exactly how to vote with our interactive wizard', path: '/vote-guide', color: '#138808' },
  { icon: '✅', title: 'Check Eligibility', subtitle: 'Find out if you\'re eligible to vote in Indian elections', path: '/eligibility', color: '#000080' },
  { icon: '🎮', title: 'Quiz Mode', subtitle: 'Test your knowledge about elections and earn badges', path: '/quiz', color: '#B8860B' },
  { icon: '📍', title: 'Polling Booth Locator', subtitle: 'Find your nearest polling station on the map', path: '/map', color: '#E67300' },
  { icon: '💬', title: 'AI Chat Assistant', subtitle: 'Ask any election-related question and get instant answers', path: '/chat', color: '#4169E1' },
];

const stats = [
  { value: 960, suffix: 'M+', label: 'Eligible Voters', icon: '🗳️' },
  { value: 543, suffix: '', label: 'Lok Sabha Seats', icon: '🏛️' },
  { value: 10, suffix: 'L+', label: 'Polling Stations', icon: '📍' },
  { value: 75, suffix: '+', label: 'Years of Democracy', icon: '🇮🇳' },
];

function AnimatedCounter({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    const el = document.getElementById(`counter-${target}`);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return <span id={`counter-${target}`}>{count}{suffix}</span>;
}

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { progressPercentage } = useProgress();
  const [reminderSet, setReminderSet] = useState(false);

  const handleReminder = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      scheduleReminder(
        '🗳️ Election Reminder',
        'Don\'t forget! Voting day is coming up. Make sure you\'re prepared!',
        3000
      );
      setReminderSet(true);
    }
  };

  return (
    <div className="page home-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-bg">
          <div className="hero-gradient" />
          <div className="hero-particles">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="particle" style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }} />
            ))}
          </div>
        </div>
        <div className="container hero-content">
          <div className="hero-text animate-fade-in-up">
            <span className="hero-badge">🇮🇳 India's Election Guide</span>
            <h1 className="hero-title">
              Your Complete Guide to
              <span className="hero-highlight"> Indian Elections</span>
            </h1>
            <p className="hero-subtitle">
              Learn about the election process, check your eligibility, find polling booths, 
              and become an informed voter — all in one place.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/vote-guide')} id="hero-cta">
                🗳️ Start Learning
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => navigate('/quiz')} id="hero-quiz-cta">
                🎮 Take a Quiz
              </button>
            </div>
          </div>
          <div className="hero-visual animate-fade-in delay-3">
            <div className="hero-card-stack">
              <div className="hero-float-card hfc-1">📊 Timeline</div>
              <div className="hero-float-card hfc-2">🗳️ Vote</div>
              <div className="hero-float-card hfc-3">✅ Eligible</div>
              <div className="hero-emoji-main">🏛️</div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Progress Tracker */}
        {progressPercentage > 0 && (
          <section className="progress-section animate-fade-in-up" id="progress-section">
            <div className="progress-card">
              <div className="progress-info">
                <h3>📈 Your Progress</h3>
                <p>Keep going! You're doing great.</p>
              </div>
              <div className="progress-bar-wrapper">
                <ProgressBar value={progressPercentage} label="Overall Completion" size="lg" />
              </div>
            </div>
          </section>
        )}

        {/* Stats */}
        <section className="stats-section" id="stats-section">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} className={`stat-card animate-fade-in-up delay-${i + 1}`}>
                <span className="stat-icon">{stat.icon}</span>
                <div className="stat-value">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Feature Cards */}
        <section className="features-section" id="features-section">
          <h2 className="section-title">Explore & Learn</h2>
          <p className="section-subtitle">Everything you need to become an informed voter</p>
          <div className="features-grid">
            {features.map((feature, i) => (
              <Card
                key={feature.path}
                icon={feature.icon}
                title={feature.title}
                subtitle={feature.subtitle}
                color={feature.color}
                onClick={() => navigate(feature.path)}
                delay={i * 100}
                id={`feature-${feature.path.slice(1)}`}
              />
            ))}
          </div>
        </section>

        {/* Reminder Section */}
        <section className="reminder-section animate-fade-in-up" id="reminder-section">
          <div className="reminder-card">
            <div className="reminder-icon">🔔</div>
            <div className="reminder-content">
              <h3>Never Miss an Election!</h3>
              <p>Get reminders for registration deadlines and voting days.</p>
            </div>
            <button
              className={`btn ${reminderSet ? 'btn-secondary' : 'btn-primary'}`}
              onClick={handleReminder}
              disabled={reminderSet}
              id="enable-reminders-btn"
            >
              {reminderSet ? '✅ Reminders Set' : '🔔 Enable Reminders'}
            </button>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq-section" id="faq-section">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Quick answers to common election queries</p>
          <Accordion items={faqData} />
        </section>

        {/* Badge Section */}
        {progressPercentage >= 70 && (
          <section className="badge-section" id="badge-section">
            <Badge userName={user?.displayName} />
          </section>
        )}
      </div>
    </div>
  );
}
