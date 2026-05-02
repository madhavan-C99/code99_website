// File: AboutLastCta.jsx
import React, { useState } from "react";
import './Aboutlastcta.css';
import "../../common_css/Common.css";

import sideDecor from '../../../assets/AboutLastCtaImgs/about-lastcta-bg1.png';

export default function AboutLastCta() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});

  /* ================= VALIDATION ================= */
  const validateField = (name, value) => {
    let error = "";

    if (name === "name") {
      if (!value.trim()) {
        error = "Name is required";
      } else if (!/^[A-Za-z ]+$/.test(value)) {
        error = "Only letters allowed";
      } else if (value.trim().length < 3) {
        error = "Minimum 3 characters";
      }
    }

    if (name === "phone") {
      if (!value.trim()) {
        error = "Phone number is required";
      } else if (!/^[0-9]+$/.test(value)) {
        error = "Only numbers allowed";
      } else if (value.length !== 10) {
        error = "Must be 10 digits";
      }
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && !/^[0-9]*$/.test(value)) return;
    if (name === "phone" && value.length > 10) return;

    setForm({ ...form, [name]: value });
    validateField(name, value);
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = (e) => {
    e.preventDefault();

    validateField("name", form.name);
    validateField("phone", form.phone);

    if (
      !form.name ||
      errors.name ||
      !form.phone ||
      errors.phone
    ) {
      return;
    }

    const phoneNumber = "916374510754"; // WhatsApp number

    const message = `
New Course Enquiry

Name: ${form.name}
Email: ${form.email || "Not provided"}
Phone: ${form.phone}
    `;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message.trim())}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="about-last-cta">
      <img src={sideDecor} alt="decor left" className="side-decor left" />
      <img src={sideDecor} alt="decor right" className="side-decor right" />

      <div className="cta-inner">
        <div className="cta-left-a">
          <h2 className="cta-title title-30">Ready to Transform Your Career and Step Into Tech?</h2>
          <p className="cta-desc text-15">
            If you’re ready to transform your career and step into tech, Code99 IT Academy gives you the practical skills, real projects, and guided support you need. 
            Our offline training, expert mentors, and placement assistance help you build confidence and move toward a successful IT career.
          </p>
        </div>

        <aside className="cta-right">
          <div className="contact-card">
            <h3 className="card-title">Get Info</h3>

            <form className="contact-form" onSubmit={handleSubmit}>

              <input
                style={{ color: "black" }}
                placeholder="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <small className="error-text">{errors.name}</small>}

              <input
                style={{ color: "black" }}
                placeholder="Email ID"
                name="email"
                value={form.email}
                onChange={handleChange}
              />

              <input
                style={{ color: "black", backgroundColor:"white" }}
                placeholder="Phone Number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
              {errors.phone && <small className="error-text">{errors.phone}</small>}

              <button type="submit" className="enroll-btn">
                Enquire Now
              </button>

            </form>
          </div>
        </aside>
      </div>
    </section>
  );
}
