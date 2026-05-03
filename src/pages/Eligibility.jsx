import { useState } from 'react';
import Button from '../components/UI/Button';
import { useProgress } from '../context/ProgressContext';
import './Eligibility.css';

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
];

export default function Eligibility() {
  const [age, setAge] = useState('');
  const [citizenship, setCitizenship] = useState('');
  const [state, setState] = useState('');
  const [result, setResult] = useState(null);
  const { completeSection } = useProgress();

  const handleCheck = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);

    if (!age || !citizenship) {
      setResult({ eligible: false, title: '⚠️ Missing Information', message: 'Please fill in all required fields.' });
      return;
    }

    if (citizenship !== 'indian') {
      setResult({
        eligible: false,
        title: '❌ Not Eligible',
        message: 'Only Indian citizens can vote in Indian elections. If you are an Overseas Citizen of India (OCI), you are not eligible to vote. However, NRIs (Non-Resident Indians) who hold Indian citizenship can register as overseas electors.',
      });
    } else if (ageNum < 18) {
      setResult({
        eligible: false,
        title: '❌ Not Yet Eligible',
        message: `You need to be at least 18 years old to vote. You'll be eligible in ${18 - ageNum} year${18 - ageNum > 1 ? 's' : ''}! In the meantime, learn about the election process so you're ready when the time comes.`,
      });
    } else {
      setResult({
        eligible: true,
        title: '✅ You Are Eligible!',
        message: `Great news! As a ${ageNum}-year-old Indian citizen${state ? ` from ${state}` : ''}, you are eligible to vote in Indian elections. Make sure you're registered on the electoral roll by visiting nvsp.in.`,
      });
      completeSection('eligibility');
    }
  };

  const reset = () => {
    setAge('');
    setCitizenship('');
    setState('');
    setResult(null);
  };

  return (
    <div className="page eligibility-page">
      <div className="container">
        <div className="eligibility-header animate-fade-in-up">
          <h1 className="section-title">✅ Eligibility Checker</h1>
          <p className="section-subtitle">
            Find out if you're eligible to vote in Indian elections in seconds.
          </p>
        </div>

        <div className="eligibility-content">
          <div className="eligibility-form-wrapper animate-fade-in-up delay-1">
            <form className="eligibility-form" onSubmit={handleCheck} id="eligibility-form">
              <div className="form-group">
                <label htmlFor="age-input">Age</label>
                <input
                  type="number"
                  id="age-input"
                  placeholder="Enter your age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  min="1"
                  max="150"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="citizenship-select">Citizenship</label>
                <select
                  id="citizenship-select"
                  value={citizenship}
                  onChange={(e) => setCitizenship(e.target.value)}
                  required
                >
                  <option value="">Select citizenship</option>
                  <option value="indian">Indian Citizen</option>
                  <option value="nri">NRI (Indian Passport)</option>
                  <option value="oci">OCI Card Holder</option>
                  <option value="foreign">Foreign National</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="state-select">State / UT (Optional)</label>
                <select
                  id="state-select"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                >
                  <option value="">Select state</option>
                  {states.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="form-actions">
                <Button type="submit" variant="primary" size="lg" icon="🔍" id="check-eligibility-btn">
                  Check Eligibility
                </Button>
                <Button variant="ghost" onClick={reset} type="button" id="reset-btn">
                  Reset
                </Button>
              </div>
            </form>
          </div>

          {result && (
            <div className={`eligibility-result animate-bounce-in ${result.eligible ? 'eligible' : 'not-eligible'}`} id="eligibility-result">
              <div className="result-icon">{result.eligible ? '🎉' : '📋'}</div>
              <h2 className="result-title">{result.title}</h2>
              <p className="result-message">{result.message}</p>
              {result.eligible && (
                <div className="result-actions">
                  <a href="https://nvsp.in" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-md">
                    📝 Register at NVSP
                  </a>
                  <a href="/vote-guide" className="btn btn-ghost btn-md">
                    🧾 Voting Guide →
                  </a>
                </div>
              )}
              {!result.eligible && result.title.includes('Not Yet') && (
                <div className="result-actions">
                  <a href="/timeline" className="btn btn-primary btn-md">
                    📊 Learn About Elections
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="eligibility-info animate-fade-in-up delay-2">
            <h3>📌 Eligibility Requirements</h3>
            <ul>
              <li><strong>Age:</strong> Must be at least 18 years on the qualifying date (January 1 of the year)</li>
              <li><strong>Citizenship:</strong> Must be an Indian citizen</li>
              <li><strong>Registration:</strong> Must be registered in the electoral roll</li>
              <li><strong>Not disqualified:</strong> Must not be disqualified under any law</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
