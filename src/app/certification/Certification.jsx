import React, { useEffect, useState } from 'react';
import './Certification.css';
import "../common_css/Common.css";

import isoBadge from "../../assets/CertificationImages/Certification_Iso.png";
// import udyamBadge from "./CertificationImages/Certification_Iso.png";
import certificateSample from "../../assets/CertificationImages/Certification_Certificate.png";
// import certificateSample1 from'./CertificationImages/certificate-1.png'
// import certificateSample2 from'./CertificationImages/certificate-2.png'
import certificationstaffs from '../../assets/CertificationImages/certification_staffs.png'

const AUTO_PLAY_MS = 2000; // ms between automatic slides

export default function Certification() {
  const badges = [
    { src: isoBadge, alt: 'ISO 9001 badge', label: 'ISO 9001:2015' },
    // { src: udyamBadge, alt: 'Udyam badge', label: 'Udyam' },

  ];

  const certificates = [
    { src: certificateSample, alt: 'Certificate preview 1' },
    // { src: certificateSample1, alt: 'Certificate preview 2' },
    // { src: certificateSample2, alt: 'Certificate preview 3'},
    // { src: certificateSample2, alt: 'Certificate preview 4'},
    {src: certificationstaffs, alt: 'certicate preview 5' }
    
  ];

  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  // tick is used to restart the interval after manual interaction (no useRef)
  const [tick, setTick] = useState(0);

  // effect: auto-advance when not paused; restarts when tick changes (manual click)
  useEffect(() => {
    if (isPaused) return undefined;

    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % certificates.length);
    }, AUTO_PLAY_MS);

    // cleanup
    return () => clearInterval(id);
  }, [isPaused, tick, certificates.length]);

  // manual dot click: show index and restart timer by bumping tick
  const goTo = (index) => {
    setActive(index);
    setTick((t) => t + 1);
  };

  return (
    <section className="cert-wrap">
      <div className="cert-card">
        <div className="cert-inner">
          {/* Title */}
          <div className="cert-title">
            <h2 className='title-30'>
              Our
              <span className="pill hl-pill">Certification</span> – Code99 IT Academy
            </h2>
            <p className="cert-intro common-description">
              At Code99 IT Academy – the Best Software Training Institute in Chennai, we provide ISO-certified training programs to ensure the highest standards of quality, consistency, and industry relevance. Every student who completes our courses receives an ISO-certified certificate, validating their practical skills, professional knowledge, and career readiness.
            </p>
          </div>

          {/* Main content using flex (left badges + right carousel) */}
          <div className="cert-content">
            {/* Left */}
            <div className="cert-left">
              <div className="badges-row">
                {badges.map((b, i) => (
                  <div key={i} className="badge-item">
                    <img  src={b.src} alt={b.alt} className="badge-img" />
                    <div className="badge-label">{b.label}</div>
                  </div>
                ))}
              </div>

              <p className="cert-support text-15">
                At Code99 IT Academy, our ISO certification ensures that your skills, knowledge, and training quality are internationally recognized, preparing you for success in Chennai’s IT industry and beyond.
              </p>
            </div>

            {/* Right - carousel */}
            <div
              className="cert-right"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="cert-preview-outer">
                <div className="cert-preview-inner">
                  <img
                    src={certificates[active].src}
                    alt={certificates[active].alt}
                    className="certificate-img"
                    // draggable="false"
                  />
                </div>
              </div>

              <div className="dots-row">
                {certificates.map((_, idx) => (
                  <button
                    key={idx}
                    className={`dot ${idx === active ? 'dot-active' : ''}`}
                    // aria-label={`Show certificate ${idx + 1}`}
                    onClick={() => goTo(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}