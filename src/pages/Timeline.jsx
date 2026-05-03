import { useState } from 'react';
import { timelineStages } from '../data/timeline';
import { useProgress } from '../context/ProgressContext';
import { useEffect } from 'react';
import './Timeline.css';

export default function Timeline() {
  const [expandedId, setExpandedId] = useState(null);
  const { completeSection } = useProgress();

  useEffect(() => {
    completeSection('timeline');
  }, [completeSection]);

  const toggleStage = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="page timeline-page">
      <div className="container">
        <div className="timeline-header animate-fade-in-up">
          <h1 className="section-title">📊 Election Timeline</h1>
          <p className="section-subtitle">
            Follow the journey of an Indian election from announcement to results. 
            Tap each stage to learn more.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line" />

          {timelineStages.map((stage, index) => (
            <div
              key={stage.id}
              className={`timeline-node animate-fade-in-up delay-${index + 1} ${expandedId === stage.id ? 'expanded' : ''}`}
              id={`timeline-stage-${stage.id}`}
            >
              <div className="timeline-dot" style={{ background: stage.color }}>
                <span className="timeline-dot-icon">{stage.icon}</span>
              </div>

              <div className="timeline-card" onClick={() => toggleStage(stage.id)}>
                <div className="timeline-card-header">
                  <div>
                    <span className="timeline-stage-num">Stage {stage.id}</span>
                    <h3 className="timeline-card-title">{stage.title}</h3>
                    <span className="timeline-date">{stage.date}</span>
                  </div>
                  <span className={`timeline-expand-icon ${expandedId === stage.id ? 'rotated' : ''}`}>
                    ▼
                  </span>
                </div>

                <p className="timeline-description">{stage.description}</p>

                <div className={`timeline-details ${expandedId === stage.id ? 'open' : ''}`}>
                  <ul className="timeline-detail-list">
                    {stage.details.map((detail, i) => (
                      <li key={i} className="timeline-detail-item">
                        <span className="timeline-bullet" style={{ background: stage.color }} />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {stage.funFact && (
                    <div className="timeline-funfact">
                      <span className="funfact-icon">💡</span>
                      <div>
                        <strong>Fun Fact:</strong> {stage.funFact}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
