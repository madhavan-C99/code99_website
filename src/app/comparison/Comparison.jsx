import React from "react";
import "./Comparison.css";
import "../common_css/Common.css";

const Comparison = () => {
  return (
    <div className="cs-comparison-section ">
      <div className="common-section">
      <h2 className="common-heading">
        <span className="common-highlight">Code99 </span> IT Academy Vs Others
      </h2>

      <p className="common-description">
         When it comes to practical learning and real job readiness, Code99 IT Academy consistently stands out as the most trusted software training institute in Chennai. 
        Our offline, hands-on approach, expert trainers, mock interviews, and strong placement support help students build real confidence. 
        Code99 delivers practical skills, career clarity, and proven results—making it the right choice for every IT aspirant.
      
      </p>
      </div>

      {/* DESKTOP */}
      <div className="cs-comparison-table cs-desktop-only">
        <div className="cs-comparison-row cs-header-row">
          <div className="cs-comparison-cell cs-first-col cs-fr-first">Institutes</div>
          <div className="cs-comparison-cell cs-fr-second">Course Fee</div>
          <div className="cs-comparison-cell cs-fr-third">Duration</div>
          <div className="cs-comparison-cell cs-fr-fourth">Mode</div>
          <div className="cs-comparison-cell cs-fr-fifth">Learning Focus</div>
          <div className="cs-comparison-cell cs-border-none cs-fr-sixth">Placement</div>
        </div>

        <div className="cs-comparison-row cs-highlight-row ">
          <div className="cs-comparison-cell cs-first-col cs-bold cs-sr-first">
            Code99 IT Academy
          </div>
          <div className="cs-comparison-cell cs-sr-second">
            Course Free <b>(₹2,500 / Month for Maintenance)</b>
          </div>
          <div className="cs-comparison-cell cs-sr-third">
            <b>200+ Hrs</b> Hands-on Training
          </div>
          <div className="cs-comparison-cell cs-sr-fourth">
            <b>100% Offline</b> Classroom Sessions
          </div>
          <div className="cs-comparison-cell cs-sr-fifth">
            <b>90% Practical</b>  + Real-time Projects
          </div>
          <div className="cs-comparison-cell cs-border-none cs-sr-sixth">
            <b>Lifetime Support</b>
          </div>
        </div>

        <div className="cs-comparison-row">
          <div className="cs-comparison-cell cs-first-col cs-bold cs-tr-first">Others</div>
          <div className="cs-comparison-cell cs-tr-second">₹30K–₹70K per Course</div>
          <div className="cs-comparison-cell cs-tr-third">120–130 Hrs</div>
          <div className="cs-comparison-cell cs-tr-fourth">Online / Hybrid</div>
          <div className="cs-comparison-cell cs-tr-fifth">70% Theory, 30% Practical</div>
          <div className="cs-comparison-cell cs-border-none cs-tr-sixth">
            Limited Assistance
          </div>
        </div>
      </div>

      {/* MOBILE */}
      <div className="cs-comparison-table cs-mobile-only">
        <div className="cs-mobile-wrapper">
          <div className="cs-left-column">
            <div className="cs-left-cell cs-header-left">Institutes</div>
            <div className="cs-left-cell cs-highlight-left cs-bold">
              Code99 IT Academy
            </div>
            <div className="cs-left-cell cs-bottom-left cs-bold">Others</div>
          </div>

          <div className="cs-right-scroll-wrapper">
            <div className="cs-right-inner">
              <div className="cs-right-row cs-header-row">
                <div className="cs-right-cell cs-mfr-first">Course Fee</div>
                <div className="cs-right-cell cs-mfr-second">Duration</div>
                <div className="cs-right-cell cs-mfr-third">Mode</div>
                <div className="cs-right-cell cs-mfr-fourth">Learning Focus</div>
                <div className="cs-right-cell cs-mfr-fifth">Placement</div>
              </div>

              <div className="cs-right-row cs-highlight-row">
                <div className="cs-right-cell cs-msr-first">Course Free <b>(₹2,500/Month for Maintenance)</b></div>
                <div className="cs-right-cell cs-msr-second"><b>200+ Hrs</b> Hands-on Training</div>
                <div className="cs-right-cell cs-msr-third"><b>100% Offline</b> Classroom Sessions</div>
                <div className="cs-right-cell cs-msr-fourth"><b>90% Practical</b> + Real-time Projects</div>
                <div className="cs-right-cell cs-msr-fifth">Lifetime Support</div>
              </div>

              <div className="cs-right-row">
                <div className="cs-right-cell cs-mtr-first">₹30K–₹70K per Course</div>
                <div className="cs-right-cell cs-mtr-second">120–130 Hrs</div>
                <div className="cs-right-cell cs-mtr-third">Online / Hybrid</div>
                <div className="cs-right-cell cs-mtr-fourth">70% Theory, 30% Practical</div>
                <div className="cs-right-cell cs-mtr-fifth">Limited Assistance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comparison;