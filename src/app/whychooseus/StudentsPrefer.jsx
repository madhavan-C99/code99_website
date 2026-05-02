
import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import Coursedata from "../course/coursedata";
import defaultPreferData from "./defaultPreferData";
import "./studentsprefer.css";
import Ctastudents from '../../assets/image/Ctastudents.jpg';
import EnrollPopupFull from "../enrollpopup/EnrollPopUp";

// common css
import "../common_css/Common1.css"

export default function StudentsPrefer() {
  const { id } = useParams();
  const course = Coursedata.find(item => item.slug === id);

  const preferContent =
    course && Array.isArray(course.prefercontent) && course.prefercontent.length > 0
      ? course.prefercontent
      : defaultPreferData;

  const preferPara =
    (course && (course.preferpara || course.preferPara || course.preferParagraph)) ||
    "Students prefer Code99 IT Academy, Chennai’s best software training institute, because it offers practical offline learning, real project work, expert trainers, and reliable placement support. The hands-on approach builds confidence, improves problem-solving, and helps learners secure better IT career opportunities in Chennai’s growing tech industry..";

  return (
    <section className="students-prefer-main-sp">
      <div className="common-section">
        <h2 className="common-heading">
          Why <span className="common-highlight">Students Prefer Code99</span> IT Academy for{" "}
          {course ? course.name : "Our"} Training in Chennai
        </h2>
      </div>

      <p className="common-description">{preferPara}</p>

      <div className="features-grid-main">
      <div  className="features-grid-sp">
        {preferContent.map((t, index) => (
          <article className="project-card hover-card" key={t.id ?? t.title ?? index}>
            <div className="corner-pref left-corner-pref" aria-hidden="true" />

            <div className="feature-card-sp">
              {t.icon ? (
                <img src={t.icon} alt={t.title || `feature-${index}`} className="feature-icon-sp hover-lite-sp" />
              ) : (
                <div className="feature-icon-placeholder" />
              )}

              <h3 className="feature-title-sp hover-lite-sp">{t.title}</h3>
              <p className="feature-description hover-lite-sp">{t.description}</p>
            </div>

            <div className="corner-pref right-corner-pref" aria-hidden="true"/>
          </article>
        ))}
      </div>
      </div>

      {/* SHOW CTA ONLY WHEN A MATCHING COURSE IS SELECTED */}
      {course && (
        <section className="cta-students">
          <p className="cta-students-first-para" style={{color:'#4A0B00', fontSize:'28px'}}>Full stack {course.name} course Offline Class </p>
        <p className="cta-students-second-para" style={{marginTop:'10px'}}>Monthly ₹ 2500/- </p>

          <button className="cta-students-button"
           onClick={() => {
        window.open(
          "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
          "_blank"
        );
      }}> Join Now </button>
        </section>
      )}
    </section>
  );
}
