import './UI.css';

export default function Stepper({ steps, currentStep, onStepClick }) {
  return (
    <div className="stepper">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;
        return (
          <div key={index} className="stepper-item-wrapper">
            <button
              className={`stepper-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              onClick={() => onStepClick && onStepClick(index)}
              id={`step-${index}`}
            >
              <div className="stepper-circle">
                {isCompleted ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 8 6.5 11.5 13 5" />
                  </svg>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span className="stepper-label">{step.label}</span>
            </button>
            {index < steps.length - 1 && <div className={`stepper-connector ${isCompleted ? 'completed' : ''}`} />}
          </div>
        );
      })}
    </div>
  );
}
