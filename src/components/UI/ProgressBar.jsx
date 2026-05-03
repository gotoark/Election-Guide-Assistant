import './UI.css';

export default function ProgressBar({ value = 0, max = 100, label, showPercent = true, color, size = 'md' }) {
  const percent = Math.min(Math.round((value / max) * 100), 100);
  const style = color ? { '--progress-color': color } : {};

  return (
    <div className={`progress-container progress-${size}`}>
      {label && (
        <div className="progress-header">
          <span className="progress-label">{label}</span>
          {showPercent && <span className="progress-percent">{percent}%</span>}
        </div>
      )}
      <div className="progress-track" style={style}>
        <div
          className="progress-fill-bar"
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
