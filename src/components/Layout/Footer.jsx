import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer-inner container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">🗳️</span>
            <div>
              <h3 className="footer-title">Election Guide Assistant</h3>
              <p className="footer-tagline">Learn. Vote. Lead.</p>
            </div>
          </div>
          <div className="footer-links-grid">
            <div className="footer-section">
              <h4>Learn</h4>
              <a href="/timeline">Election Timeline</a>
              <a href="/vote-guide">Voting Guide</a>
              <a href="/eligibility">Check Eligibility</a>
            </div>
            <div className="footer-section">
              <h4>Explore</h4>
              <a href="/quiz">Take a Quiz</a>
              <a href="/map">Find Booths</a>
              <a href="/chat">Ask Assistant</a>
            </div>
            <div className="footer-section">
              <h4>Resources</h4>
              <a href="https://nvsp.in" target="_blank" rel="noopener noreferrer">NVSP Portal</a>
              <a href="https://eci.gov.in" target="_blank" rel="noopener noreferrer">ECI Website</a>
              <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer">Voter Helpline</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-disclaimer">
            📌 This is an educational app. For official information, visit{' '}
            <a href="https://eci.gov.in" target="_blank" rel="noopener noreferrer">
              eci.gov.in
            </a>
          </p>
          <p className="footer-copyright">
            © {new Date().getFullYear()} Election Guide Assistant. Made with 🇮🇳 for democracy.
          </p>
        </div>
      </div>
    </footer>
  );
}
