import { useState } from 'react';
import './UI.css';

export default function Accordion({ items }) {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="accordion">
      {items.map((item) => (
        <div
          key={item.id}
          className={`accordion-item ${openId === item.id ? 'open' : ''}`}
          id={`faq-${item.id}`}
        >
          <button
            className="accordion-header"
            onClick={() => toggle(item.id)}
            aria-expanded={openId === item.id}
          >
            <span className="accordion-question">{item.question}</span>
            <span className="accordion-chevron">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 10 13 14 9" />
              </svg>
            </span>
          </button>
          <div className="accordion-body">
            <div className="accordion-content">
              <p>{item.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
