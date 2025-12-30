import React from 'react';
import './ProgressIndicator.css';

function ProgressIndicator({ currentStep = 0 }) {
  const steps = [1, 2, 3];

  return (
    <div className="progress-indicator">
      <div className="progress-container">
        {steps.map((step, index) => (
          <React.Fragment key={step}>
            <div className={`step-circle ${currentStep >= step ? 'completed' : ''}`}>
              {currentStep >= step ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              ) : (
                <span className="step-number">{step}</span>
              )}
            </div>
            {index < steps.length - 1 && <div className="step-line" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default ProgressIndicator;

