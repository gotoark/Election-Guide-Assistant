import { useState, useCallback, useEffect } from 'react';
import Stepper from '../components/UI/Stepper';
import Button from '../components/UI/Button';
import { useProgress } from '../context/ProgressContext';
import './VoteGuide.css';

const steps = [
  { label: 'Registration' },
  { label: 'Polling Booth' },
  { label: 'Documents' },
  { label: 'Voting' },
];

export default function VoteGuide() {
  const [currentStep, setCurrentStep] = useState(0);
  const { completeSection } = useProgress();

  const goNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const goPrev = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    if (currentStep === steps.length - 1) {
      completeSection('voteguide');
    }
  }, [currentStep, completeSection]);

  const renderStep = useCallback(() => {
    switch (currentStep) {
      case 0:
        return <StepRegistration />;
      case 1:
        return <StepPollingBooth />;
      case 2:
        return <StepDocuments />;
      case 3:
        return <StepVoting />;
      default:
        return null;
    }
  }, [currentStep]);

  return (
    <div className="page voteguide-page">
      <div className="container">
        <div className="voteguide-header animate-fade-in-up">
          <h1 className="section-title">🧾 Step-by-Step Voting Guide</h1>
          <p className="section-subtitle">
            Follow these 4 simple steps to cast your vote with confidence.
          </p>
        </div>

        <div className="voteguide-stepper animate-fade-in-up delay-1">
          <Stepper steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />
        </div>

        <div className="voteguide-content animate-fade-in" key={currentStep}>
          {renderStep()}
        </div>

        <div className="voteguide-nav">
          <Button
            variant="ghost"
            onClick={goPrev}
            disabled={currentStep === 0}
            icon="←"
            id="prev-step-btn"
          >
            Previous
          </Button>
          <span className="step-indicator">
            Step {currentStep + 1} of {steps.length}
          </span>
          <Button
            variant="primary"
            onClick={goNext}
            disabled={currentStep === steps.length - 1}
            id="next-step-btn"
          >
            Next →
          </Button>
        </div>
      </div>
    </div>
  );
}

function StepRegistration() {
  return (
    <div className="step-content">
      <div className="step-icon-large">📝</div>
      <h2 className="step-title">Step 1: Check Your Voter Registration</h2>
      <p className="step-desc">
        Before you can vote, you must be registered as a voter in your constituency. 
        Here's how to check and register:
      </p>

      <div className="step-cards">
        <div className="info-card">
          <h4>🌐 Check Online</h4>
          <p>Visit the <strong>National Voters' Service Portal (NVSP)</strong> at <a href="https://nvsp.in" target="_blank" rel="noopener noreferrer">nvsp.in</a> and search using your name or EPIC number.</p>
        </div>
        <div className="info-card">
          <h4>📱 Via App</h4>
          <p>Download the <strong>Voter Helpline App</strong> from Google Play Store or Apple App Store. Search for your name in the electoral roll.</p>
        </div>
        <div className="info-card">
          <h4>📞 By Phone</h4>
          <p>Call the <strong>Election Commission helpline 1950</strong> to check your registration status or get help with the process.</p>
        </div>
      </div>

      <div className="step-tip">
        <span className="tip-icon">💡</span>
        <div>
          <strong>New Registration?</strong> Fill <strong>Form 6</strong> online at nvsp.in with your photo, age proof, and address proof. Registration typically takes 2-4 weeks.
        </div>
      </div>
    </div>
  );
}

function StepPollingBooth() {
  return (
    <div className="step-content">
      <div className="step-icon-large">📍</div>
      <h2 className="step-title">Step 2: Find Your Polling Booth</h2>
      <p className="step-desc">
        Your assigned polling station is based on your registered address. Here's how to find it:
      </p>

      <div className="step-cards">
        <div className="info-card highlight">
          <h4>🗺️ Use Our Booth Locator</h4>
          <p>Try our <a href="/map"><strong>Polling Booth Locator</strong></a> to find nearby booths on the map with directions and details.</p>
        </div>
        <div className="info-card">
          <h4>🔍 Check Your Voter Slip</h4>
          <p>The <strong>voter information slip</strong> distributed before elections contains your booth number and address. Keep it safe!</p>
        </div>
        <div className="info-card">
          <h4>📋 Via Electoral Roll</h4>
          <p>Search the <strong>electoral roll</strong> on the CEO (Chief Electoral Officer) website of your state for your booth details.</p>
        </div>
      </div>

      <div className="step-tip">
        <span className="tip-icon">⏰</span>
        <div>
          <strong>Plan Ahead!</strong> Visit your polling booth location a day before voting so you know the exact route and avoid last-minute confusion.
        </div>
      </div>
    </div>
  );
}

function StepDocuments() {
  const documents = [
    { icon: '🪪', name: 'EPIC (Voter ID Card)', primary: true },
    { icon: '🆔', name: 'Aadhaar Card', primary: false },
    { icon: '📘', name: 'Passport', primary: false },
    { icon: '🚗', name: 'Driving License', primary: false },
    { icon: '💳', name: 'PAN Card', primary: false },
    { icon: '🏢', name: 'Govt. Service ID', primary: false },
    { icon: '🎓', name: 'Student ID (with photo)', primary: false },
    { icon: '🏦', name: 'Bank Passbook (with photo)', primary: false },
    { icon: '📄', name: 'MNREGA Job Card', primary: false },
  ];

  return (
    <div className="step-content">
      <div className="step-icon-large">📄</div>
      <h2 className="step-title">Step 3: Carry Required ID</h2>
      <p className="step-desc">
        You must carry a valid photo ID to the polling station. Any one of these is accepted:
      </p>

      <div className="docs-grid">
        {documents.map((doc, i) => (
          <div key={i} className={`doc-item ${doc.primary ? 'primary' : ''}`}>
            <span className="doc-icon">{doc.icon}</span>
            <span className="doc-name">{doc.name}</span>
            {doc.primary && <span className="doc-badge">Recommended</span>}
          </div>
        ))}
      </div>

      <div className="step-tip warning">
        <span className="tip-icon">⚠️</span>
        <div>
          <strong>Important:</strong> Without a valid photo ID, you may not be allowed to vote. Always carry your <strong>EPIC</strong> as it's the fastest to verify.
        </div>
      </div>
    </div>
  );
}

function StepVoting() {
  return (
    <div className="step-content">
      <div className="step-icon-large">🗳️</div>
      <h2 className="step-title">Step 4: The Voting Process</h2>
      <p className="step-desc">
        Here's exactly what happens when you arrive at the polling station:
      </p>

      <div className="voting-steps">
        {[
          { num: 1, title: 'Queue Up', desc: 'Join the queue at your assigned polling station. Booths are typically open from 7 AM to 6 PM.', icon: '🚶' },
          { num: 2, title: 'Identity Check', desc: 'Show your photo ID to the polling officer. Your name is verified against the electoral roll.', icon: '🪪' },
          { num: 3, title: 'Ink Application', desc: 'Indelible ink is applied to your left index finger to prevent double voting.', icon: '✍️' },
          { num: 4, title: 'Receive Slip', desc: 'You receive a slip with your serial number. Proceed to the voting compartment.', icon: '📋' },
          { num: 5, title: 'Cast Vote on EVM', desc: 'In the private compartment, press the button next to your preferred candidate on the EVM (Electronic Voting Machine).', icon: '🖲️' },
          { num: 6, title: 'Verify on VVPAT', desc: 'Check the VVPAT paper slip that shows your selected candidate (visible for 7 seconds).', icon: '🧾' },
          { num: 7, title: 'Exit', desc: 'Leave the polling station. Your vote is now securely recorded! 🎉', icon: '🚪' },
        ].map((s) => (
          <div key={s.num} className="voting-step-item animate-fade-in-up" style={{ animationDelay: `${s.num * 100}ms` }}>
            <div className="voting-step-num">{s.icon}</div>
            <div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="evm-section">
        <h3>🖥️ Understanding the EVM</h3>
        <div className="evm-diagram">
          <div className="evm-unit">
            <div className="evm-label">Ballot Unit</div>
            <div className="evm-desc">Shows candidate names, party symbols, and blue buttons for selection</div>
          </div>
          <div className="evm-connector">→</div>
          <div className="evm-unit">
            <div className="evm-label">Control Unit</div>
            <div className="evm-desc">Operated by polling officer, records and stores votes securely</div>
          </div>
          <div className="evm-connector">→</div>
          <div className="evm-unit accent">
            <div className="evm-label">VVPAT</div>
            <div className="evm-desc">Prints paper slip for voter verification — confirms vote accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
}
