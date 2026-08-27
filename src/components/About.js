import React from 'react';

export default function About(props) {
  return (
    <div className="glass-card mb-4 mt-4">
      <h1 className="mb-4 text-center fw-bold">About TextUtils</h1>
      <div className="accordion accordion-premium" id="accordionAbout">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
              <strong>Analyze Your Text</strong>
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionAbout">
            <div className="accordion-body">
              TextUtils gives you a way to analyze your text quickly and efficiently. Be it word count, character count, sentence count, paragraph count, readability calculations or removing extra spaces and formatting.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
              <strong>Free to Use</strong>
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionAbout">
            <div className="accordion-body">
              TextUtils is a free word counter and character counter utility that provides instant analysis. It's suitable for writing text with word/character limits, developer string formats, or speech synthesis needs.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
              <strong>Browser Compatible & Clean</strong>
            </button>
          </h2>
          <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionAbout">
            <div className="accordion-body">
              This text-analyzer utility works in any modern web browser such as Chrome, Firefox, Safari, Edge, Opera. It supports cleaning copy-pasted text from blogs, essays, books, code comments, or emails.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
