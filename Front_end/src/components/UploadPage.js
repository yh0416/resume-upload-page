import React, { useState } from 'react';
import './UploadPage.css';
import DropZone from './DropZone';
import ProgressIndicator from './ProgressIndicator';

function UploadPage() {
  const [currentStep, setCurrentStep] = useState(0); // 0 = no progress, 3 = all complete
  const [fileName, setFileName] = useState(null);

  const handleFileUpload = (file) => {
    if (file) {
      setFileName(file.name);
      setCurrentStep(3); // All steps complete when file uploaded
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-page-content">
        {/* Left Section */}
        <section className="left-section">
          <div className="title-area">
            <h2 className="main-title">Finish!</h2>
            <h3 className="subtitle">Upload Your Resume</h3>
            <p className="description">
              Upload your resume, the platform will help you parse and optimize, you can complete this step
            </p>
          </div>
          
          <img 
            src="/f3b98a45b95147719af263d1e992460c384c379e.png" 
            alt="Cat with phone illustration" 
            className="cat-illustration"
          />
        </section>

        {/* Right Section */}
        <section className="right-section">
          <div className="upload-card">
            <h2 className="card-title">Upload file</h2>
            
            <DropZone onFileUpload={handleFileUpload} />
            
            <div className="button-group">
              <button className="btn btn-secondary">Last step</button>
              <button className="btn btn-primary">Finish</button>
            </div>
            
            <ProgressIndicator currentStep={currentStep} />
          </div>
        </section>
      </div>
    </div>
  );
}

export default UploadPage;

