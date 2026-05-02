// LastCta.jsx
import React from "react";
import "./LastCta.css";
import "../../common_css/Common.css";
import RightImage from "../../../assets/LastCtaImages/LastCta_img.png"; // put your PNG in the same folder
import Coursedata from "../coursedata";
import { useParams } from "react-router-dom";

export default function LastCta() {
  const { id } = useParams();
const course = Coursedata.find(item => item.slug === id);



  return (
    <section className="last-cta-" role="region" aria-label="Call to action">
      <div className="last-cta-inner">
        {/* Left text block */}
        <div className="cta-text">
          <h2 className="cta-title title-30">
            Launch Your IT Career — Join the Best {course.name} Course in Chennai Now
            {/* GET SKILLED, GET HIRED — START YOUR
            <br />
            OFFLINE JOURNEY TODAY! */}
          </h2>

          <p className="cta-sub text-15">
            {course.ctalastpara}
          </p>

          <button
            className="cta-btn"
            aria-label="Enroll Now"
            type="button"
            onClick={() => {
            window.open(
          "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
          "_blank"
        );
      }}
          >Enroll Now →
          </button>
        </div>

        {/* Right image block (single PNG) */}
        <div className="cta-image" aria-hidden="true">
          <img src={RightImage} alt="" />
        </div>
      </div>
    </section>
  );
}
