import { useState, useRef } from "react";
import "../Contact/contact.css";
import "../common_css/Common.css";

// images + icons
import Contactmain from "../../assets/image/contact-main.png";


import contact_write_1 from "../../assets/contact_images/contact_write_1.png";
import contact_write_2 from "../../assets/contact_images/contact_write_2.png";
import contact_write_3 from "../../assets/contact_images/contact_write_3.png";
import contact_write_4 from "../../assets/contact_images/contact_write_4.png";
//meta data
import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaGoogle,
  FaPhone,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

// common css
import "../../app/common_css/Common1.css"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "", 
    course: "",
    social: "",
    message: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  // NEW: email suggestion state and typed buffer
  const [emailSuggestion, setEmailSuggestion] = useState("");
  const [typedEmail, setTypedEmail] = useState("");
  const [showSuggestionPill, setShowSuggestionPill] = useState(false);
  const suggestionTimer = useRef(null);

  const courses = [
    "Select Course",
    "Full Stack Web Development",
    "Full Stack Python",
    "Full Stack Java",
    "Ui/Ux",
    "Digital Marketing",
    "Data Analytics",
    "Others",
  ];
  const social=[
    "How You Get To Know About Code99 ? ",
    "Instagram",
    "Facebook",
    "Youtube",
    "influencer",
    "Direct Visit",
    "LinkedIn",
    "Google Search",
    "Google Map",
    "Reference",
    "Others",
  ]

  /* ---------- helpers ---------- */
  function suggestEmailCorrection(email) {
    if (!email || !email.includes("@")) return "";
    const [local = "", domainRaw = ""] = email.split("@");
    const domain = domainRaw.toLowerCase().trim();

    // Common typos map — expand as needed
    const map = {
      "gmial.com": "gmail.com",
      "gmai.com": "gmail.com",
      "gmail.con": "gmail.com",
      "hotnail.com": "hotmail.com",
      "hotmai.com": "hotmail.com",
      "yahho.com": "yahoo.com",
      "yaho.com": "yahoo.com",
      "outllok.com": "outlook.com",
      "outlok.com": "outlook.com",
      "icloud.con": "icloud.com",
    };

    if (map[domain]) return `${local}@${map[domain]}`;

    // If domain ends with a single-letter TLD like ".c" or just a trailing dot, suggest ".com"
    if (domain.endsWith(".") || domain.match(/\.[a-zA-Z]$/)) {
      const base = domain.replace(/\.$/, "").replace(/\.[a-zA-Z]$/, "");
      if (base) return `${local}@${base}.com`;
    }

    if (domain.match(/^(gmail|gmai|gmial)\.co$/)) {
      return `${local}@gmail.com`;
    }

    if (domain.startsWith("gma") && !domain.includes("gmail")) return `${local}@gmail.com`;
    if (domain.startsWith("hot") && !domain.includes("hotmail")) return `${local}@hotmail.com`;
    if (domain.startsWith("yah") && !domain.includes("yahoo")) return `${local}@yahoo.com`;
    if (domain.startsWith("out") && !domain.includes("outlook")) return `${local}@outlook.com`;

    return "";
  }

  /* ---------- validators ---------- */
  const validators = {
    name: (v) => (v.trim() ? "" : "Name is required"),
    email: (v) => {
      const val = (v || "").trim().toLowerCase();
      if (!val) return "Email is required";

      const re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{1,}$/i;
      if (!re.test(val)) return "Enter a valid email";

      const parts = val.split("@");
      if (parts.length < 2) return "Enter a valid email";
      const domain = parts[1];
      if (!domain || domain.endsWith(".")) return "Enter a valid email";
      const domainParts = domain.split(".");
      const tld = domainParts[domainParts.length - 1] || "";
      if (tld.length < 2) return "Enter a valid email"; // catches `.c`

      return "";
    },
    mobile: (v) => {
      if (!v) return "Mobile is required";
      return /^[6-9]\d{9}$/.test(v) ? "" : "Enter a valid 10-digit mobile number";
    },
    course: (v) => (v ? "" : "Please select a course"),
    message: (v) => (v.trim() ? "" : "Please enter a message"),
    // agree: (v) => (v ? "" : "You must agree to be contacted"),
  };

  function validateField(name, value) {
    const validator = validators[name];
    if (!validator) return "";
    return validator(value);
  }

  function validateAll() {
    const newErrors = {};
    Object.keys(validators).forEach((k) => {
      const err = validateField(k, form[k]);
      if (err) newErrors[k] = err;
    });
    setErrors(newErrors);
    return newErrors;
  }

  /* ---------- handlers ---------- */
  function handleEmailTyping(v) {
    // update typed buffer immediately
    setTypedEmail(v);
    // clear old timer
    if (suggestionTimer.current) clearTimeout(suggestionTimer.current);

    // start debounce (400ms)
    suggestionTimer.current = setTimeout(() => {
      const suggestion = suggestEmailCorrection(v);
      setEmailSuggestion(suggestion);
      setShowSuggestionPill(Boolean(suggestion));
    }, 400);
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    if (name === "mobile") {
      const digits = value.replace(/\D/g, "").slice(0, 10);
      setForm((p) => ({ ...p, mobile: digits }));
      setErrors((prev) => {
        const copy = { ...prev };
        const err = validateField("mobile", digits);
        if (err) copy.mobile = err;
        else delete copy.mobile;
        return copy;
      });
      return;
    }

    const newVal = type === "checkbox" ? checked : value;
    setForm((p) => ({ ...p, [name]: newVal }));

    setErrors((prev) => {
      const copy = { ...prev };
      const err = validateField(name, newVal);
      if (err) copy[name] = err;
      else delete copy[name];
      return copy;
    });

    if (name === "email") {
      handleEmailTyping(value);
    }
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));

    // validate on blur
    setErrors((prev) => {
      const copy = { ...prev };
      const err = validateField(name, form[name]);
      if (err) copy[name] = err;
      else delete copy[name];
      return copy;
    });

    // immediate suggestion on blur
    if (name === "email") {
      if (suggestionTimer.current) clearTimeout(suggestionTimer.current);
      const suggestion = suggestEmailCorrection(form.email || typedEmail);
      setEmailSuggestion(suggestion);
      setShowSuggestionPill(Boolean(suggestion));
    }
  }

  function applySuggestion() {
    if (!emailSuggestion) return;
    setForm((p) => ({ ...p, email: emailSuggestion }));
    setTypedEmail(emailSuggestion);
    setShowSuggestionPill(false);
    setEmailSuggestion("");
    // re-validate
    setErrors((prev) => {
      const copy = { ...prev };
      const err = validateField("email", emailSuggestion);
      if (err) copy.email = err;
      else delete copy.email;
      return copy;
    });
  }

  function dismissSuggestion() {
    setShowSuggestionPill(false);
    setEmailSuggestion("");
  }

  function handleSubmit(e) {
  e.preventDefault();
  setSubmitAttempted(true);

  const normalized = {
    ...form,
    name: form.name.trim(),
    email: form.email.trim().toLowerCase(),
    message: form.message.trim(),
  };

  setForm(normalized);

  const newErrors = {};
  Object.keys(validators).forEach((k) => {
    const err = validateField(k, normalized[k]);
    if (err) newErrors[k] = err;
  });

  setErrors(newErrors);
  setTouched({
    name: true,
    email: true,
    mobile: true,
    course: true,
    social: true,
    message: true,
    // agree: true,
  });

  if (Object.keys(newErrors).length !== 0) return;

  /* ✅ WhatsApp integration (AFTER validation passes) */
  const whatsappNumber = "916374510754";

  const message = `
New Course Enquiry

Name: ${normalized.name}
Email: ${normalized.email}
Mobile: +91${normalized.mobile}
Course: ${normalized.course}
How did you get to know about Code99: ${normalized.social}

Message:
${normalized.message}
  `.trim();

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  window.open(whatsappURL, "_blank");

  setForm({
    name: "",
    email: "",
    mobile: "",
    course: "",
    social: "",
    message: "",
    agree: false,
  });

  setErrors({});
  setTouched({});
  setSubmitAttempted(false);
}


  const showInvalid = (field) => Boolean(errors[field] && (touched[field] || submitAttempted));

  return (
    <>
    <HelmetProvider>
           {/* Meta Title and description */}
          <Helmet>
            <title>Contact Code99 IT Academy for Enquiry, Admission & Details</title>
            <meta
              name="description"
              content={ "Contact Code99 IT Academy, Chennai for course enquiry, admission support, fee details, demo classes and training guidance. Our team is ready to assist you quickly."}
              
            />
            <meta
              name="keywords"
              content="Code99 IT Academy Enquiry, Admission IT Courses Chennai, Course Details Chennai, Software Training Chennai, Contact IT Institute Chennai"
            />
          </Helmet>
        {/* ------------------------- */}
        </HelmetProvider>
      {/* <Navbar /> */}
      <section>
      <section className="main-contact">
        <section className="contact-hero">
          <div>
            <h2 className="title-30">
              Get in Touch with <span className="highlights">Code99</span> IT Academy
            </h2>
            <p className="text-15">
              Reach out to Code99 IT Academy in Velachery, Chennai, for course guidance,
              admission support,
              and training details. We offer Free IT Training, practical sessions, and
              placement assistance. Call or email us for quick help and enrollment.
            </p>
          </div>
        </section>
      </section>

      {/* WRITE TO US  */}
       <section className="contact-cards-band-write sec-mb-60" aria-label="Write To Us">
      <div className="contact-cards-inner-write">
        <div className="contact-left-write">
          <h3 className="contact-left-title-write title-30">Write To Us</h3>
          <p className="contact-left-copy-write">
            Send us an email for immediate help with enquiries, HR needs, placement support, or general info.
          </p>
        </div>

        <div className="contact-right-write">
          <div className="cards-decor-write"> {/* dotted decorative panel behind cards */} </div>

          <div className="contact-cards-write">
            <article className="contact-card-write">
              <img src={contact_write_1} alt="HR" className="card-icon" />
              <div className="card-title-write">Hr</div>
              <a className="card-mail-write" href="mailto:hr@code99itacademy.com">hr@code99itacademy.com</a>
            </article>

            <article className="contact-card-write">
              <img src={contact_write_2} alt="Info" className="card-icon-write" />
              <div className="card-title-write">Info</div>
              <a className="card-mail-write" href="mailto:info@code99itacademy.com">info@code99itacademy.com</a>
            </article>

            <article className="contact-card-write highlighted-write">
              <img src={contact_write_3} alt="Enquiry" className="card-icon-write" />
              <div className="card-title-write">Enquiry</div>
              <a className="card-mail-write" href="mailto:enquiry@code99itacademy.com">enquiry@code99itacademy.com</a>
            </article>

            <article className="contact-card-write">
              <img src={contact_write_4} alt="Placement" className="card-icon-write" />
              <div className="card-title-write">Placement</div>
              <a className="card-mail-write" href="mailto:placement@code99itacademy.com">placement@code99itacademy.com</a>
            </article>
          </div>
        </div>
      </div>
    </section>

      {/* <section className="contact-section-write"> */}

          {/* bottom social cards */}
        <div className="bottom-cards sec-mb-60" style={{ marginTop: 34 }}>
  <a className="social-card" href="https://www.facebook.com/code99itacademy/" target="_blank" rel="noopener noreferrer">
    <FaFacebookF className="cont-soci-icon" />
    <br />Facebook<br />
    <small>code99itacademy</small>
  </a>

  <a className="social-card" href="https://www.instagram.com/code99_it_academy/" target="_blank" rel="noopener noreferrer">
    <FaInstagram className="cont-soci-icon" />
    <br />Instagram<br />
    <small>code99_it_academy</small>
  </a>

  <a className="social-card" href="https://x.com/code99training" target="_blank" rel="noopener noreferrer">
    <BsTwitterX className="cont-soci-icon" />
    <br />X<br />
    <small>code99training</small>
  </a>

  <a className="social-card" href="https://www.youtube.com/@Code99ITAcademy" target="_blank" rel="noopener noreferrer">
    <FaYoutube className="cont-soci-icon" />
    <br />YouTube<br />
    <small>@Code99ITAcademy</small>
  </a>

  <a className="social-card" href="https://www.linkedin.com/company/code99itacademy/" target="_blank" rel="noopener noreferrer">
    <FaLinkedinIn className="cont-soci-icon" />
    <br />Linked In<br />
    <small>code99itacademy</small>
  </a>

  <a className="social-card" href="https://share.google/RjTDhbRUSQnVLyBPc " target="_blank" rel="noopener noreferrer">
    <FaGoogle className="cont-soci-icon" />
    <br />Google My Business<br />
    <small>Code99itacademy</small>
  </a>
</div>

        {/* main left/right */}
        <div className="contact-main sec-mb-60">
          <div className="left-art"><img src={Contactmain} alt="support illustration" /></div>

          <div className="right-form-card">
            <div className="form-inner-contact">
              <h2 className="form-title-contact title-30"><span className="hl-pill">Send Us</span> A Message</h2>
              <p className="form-sub-contact text-15">Send a message and get instant guidance from our support team.</p>

              <form onSubmit={handleSubmit} className="contact-form-contact" noValidate>
               <div style={{ position: "relative",display:'flex',flexDirection:'column',alignContent:"center",justifyContent:"center",margin:"8px 0px" }}>
                   <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Full Name *"
                  data-invalid={showInvalid("name")}
                />
                {showInvalid("name") && <div className="error-msg">{errors.name}</div>}
               </div>

                <div style={{ position: "relative",display:'flex',flexDirection:'column',alignContent:"center",justifyContent:"center",margin:"8px 0px" }}>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Email *"
                    type="email"
                    data-invalid={showInvalid("email")}
                    style={{ paddingRight: showSuggestionPill ? 120 : undefined }}
                    
                  />
                  {showInvalid("email") && <div className="error-msg">{errors.email}</div>}
                
                </div>

                <div style={{ position: "relative",display:'flex',flexDirection:'column',alignContent:"center",justifyContent:"center",margin:"8px 0px" }}> 
                    <div className="mobile-wrapper">
                      <span className="mobile-prefix">+91</span>
                
                      <input
                          type="tel"
                          name="mobile"
                          placeholder="Enter Mobile Number *"
                          value={form.mobile}
                          onChange={(e) => {
                            let val = e.target.value;

                            // if user starts typing numbers -> auto-add +91
                            if (!val.startsWith("+91")) {
                              val = "" + val.replace(/\+91/, "").replace(/\D/g, "");
                            }

                            setForm({ ...form, mobile: val });
                          }}
                        />

                    </div>
                    {showInvalid("mobile") && <div className="error-msg">{errors.mobile}</div>}
                </div>

                <select
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  data-invalid={showInvalid("course")}
                >
                  {courses.map((c, i) => (
                    <option key={i} value={i === 0 ? "" : c}>
                      {c}
                    </option>
                  ))}
                </select>
                {showInvalid("course") && <div className="error-msg">{errors.course}</div>}
                {/*  */}
                <select
                name="social"
                value={form.social}
                onChange={handleChange}
                onBlur={handleBlur}
                data-invalid={showInvalid("social")}>
                  {social.map((c, i) => (
                    <option key={i} value={i === 0 ? "" : c}>
                      {c}
                      </option>
                    ))}
                    </select>
                    {showInvalid("social") && (
                      <div className="error-msg">{errors.social}</div>)}

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Message *"
                  data-invalid={showInvalid("message")}
                />
                {showInvalid("message") && <div className="error-msg">{errors.message}</div>}

                {/* {showInvalid("agree") && <div className="error-msg">{errors.agree}</div>} */}

                <button className="btn-send" type="submit"> Send Enquiry </button>
              </form>
            </div>
          </div>
        </div>

        
        {/* top cards */}
        <div className="top-cards sec-mb-60">
          <div className="info-card">
            <div className="contact-icon"><FaMapMarkerAlt /></div>
            <div>
              <h4>Visit Us</h4>
              <p>No 16, 1st floor, Sarathy Nagar, Opp., To Vijaya Nagar Bus stop, Velachery, Chennai - 600 042.</p>
            </div>
          </div>

          <div className="info-card">
            <div className="contact-icon"><FaEnvelope /></div>
            <div>
              <h4>Write To Us</h4>
              <p> <a style={{color:'blue'}} href="info@code99itacademy.com">info@code99itacademy.com</a></p>
            </div>
          </div>

          <div className="info-card">
            <div className="contact-icon"><FaClock /></div>
            <div>
              <h4>Hours Of Operation</h4>
              <div style={{ alignContent: "center", alignItems: "center" }}>
                <p style={{ margin: "0px" }}><li>Mon - Sat:</li></p>
                <p style={{ margin: "0px" }}>7:00 AM - 09:00 PM</p>
                <p style={{ margin: "0px" }}><li>Sun - Holiday</li></p>
              </div>
            </div>
          </div>

          <div className="info-card">
            <div className="contact-icon"><FaPhone /></div>
            <div>
              <h4>Give us a call</h4>
              <p>+91 63 745 10 754</p>
            </div>
          </div>
        </div>

      {/* </section> */}

      {/* CTA + Map */}
      <section style={{display:'flex', justifyContent:'center', alignItems:'center', marginBottom:'60px'}}>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124413.97702544903!2d80.13913474362265!3d12.975895234667648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d70050d495f%3A0xe1b0d7791146206d!2sCode99%20IT%20Academy!5e0!3m2!1sen!2sin!4v1763635110749!5m2!1sen!2sin"
          width="98%"
          height="450"
          style={{borderRadius:'10px',}}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
</section>
    </>
  );
}
