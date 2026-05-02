// File: about_us/AboutUs.jsx
import React from "react";
import "./AboutUs.css";
import aboutArt from "../../../assets/AboutUsImages/about-about_us.png"; // <-- put your PNG here
import "../../common_css/Common.css"



export default function AboutUs() {
  return (
    <section className="about-section">

          {/* top title */}
         <div className="top-title ">
            <h2 className="common-heading"><span className="common-highlight">About Us</span>- Code 99 IT Academy </h2>
            <p className="top-title-para common-description">
                Code99 IT Academy is recognized as the Best IT Training Institute in Chennai, offering free IT training with practical, offline learning designed for real job readiness. Our expert trainers, hands-on projects, mock interviews, and supportive environment help students build confidence, master essential IT skills, and start strong careers with clarity and opportunity.
            </p>
            <p className="top-title-para common-description">
              At Code99 IT Academy, we offer a wide range of IT courses in Chennai, including Python, Java, Full Stack Development, Digital Marketing with AI, and UI/UX Design. Our expert trainers, offline classes, and real project-based learning help students gain practical knowledge, build confidence, and become fully job-ready.
            </p>
          </div>

      <div className="about-container">
        {/* LEFT: image */}
        <div className="about-left">
          <img src={aboutArt} alt="About artwork" className="about-image" />
        </div>

        {/* RIGHT: content */}
        <div className="about-right">
          {/* main heading with highlighted word */}
          <h2 className="main-heading-about">
            Why Code99 IT Academy Is the Best IT Training Institute in Chennai
          </h2>

          {/* paragraph(s) */}
          <p className="about-text common-description">
           Code99 IT Academy is the recognized best IT training institute in Chennai for 2025 because of its 100% practical learning approach, affordable monthly fees, and dedicated placement support. These strong USPs make it a trusted choice for students seeking real-time, job-focused IT training.
          </p>

          <p className="about-text common-description">
            Led by founder Sudhakar, it offers course-we-offer modules such as Full Stack Development, Java, Python, Digital Marketing, and UI/UX Design. Students become highly job-ready professionals supported by 4.9 Google ratings, hands-on projects, mock interviews, and consistent real-world exposure.
          </p>

          {/* enroll button (onclick left empty) */}
          <div className="button-wrap">
            <button
              className="enroll-btn-abt"
               onClick={() => {
        window.open(
          "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
          "_blank"
        );
      }}>Enroll Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
