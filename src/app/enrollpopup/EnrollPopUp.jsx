// // EnrollPopupFull.jsx
// import React, { useEffect, useRef, useState } from "react";
// import "../enrollpopup/EnrollPopup.css";

// // sample image (optional)
// const sampleImage = "/mnt/data/f4cf088f-3292-4605-a498-3c2344bafef0.png";

// export default function EnrollPopupFull({
//   delayMs = 8000, // show after 10 seconds by default
//   storageKey = "enroll_popup_closed",
//   ignoreStorage = false, // dev override: set to true to force-show
// }) {
//   const [mounted, setMounted] = useState(false);
//   const [visible, setVisible] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const popupRef = useRef(null);
//   const timerRef = useRef(null);
//   const prevActiveRef = useRef(null);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     mobile: "",
//     course: "",
//     message: "",
//   });
//   const [errors, setErrors] = useState({});

//   const courses = [
//     "", // placeholder
//     "Full Stack Development",
//     "Full Stack Java",
//     "Full Stack Python",
//     "UI/UX",
//     "Digital Marketing",
//     "Business Analyst",
//   ];

//   // debug: runs once — remove if you want no logs
//   useEffect(() => {
//     console.log(
//       "EnrollPopupFull: file loaded (dev log). storage flag:",
//       localStorage.getItem(storageKey)
//     );
//   }, [storageKey]);

//   useEffect(() => {
//     const closed = localStorage.getItem(storageKey);
//     if (!ignoreStorage && closed === "1") {
//       console.log("EnrollPopupFull: popup suppressed by localStorage flag.");
//       return;
//     }

//     timerRef.current = setTimeout(() => {
//       prevActiveRef.current = document.activeElement; // for returning focus later
//       setMounted(true);
//       requestAnimationFrame(() => setVisible(true));
//     }, delayMs);

//     return () => clearTimeout(timerRef.current);
//   }, [delayMs, storageKey, ignoreStorage]);

//   function close(savePreference = true) {
//     setVisible(false);
//     // match longest transition in CSS (360ms)
//     setTimeout(() => {
//       setMounted(false);
//       if (prevActiveRef.current && prevActiveRef.current.focus) {
//         prevActiveRef.current.focus();
//       }
//     }, 360);
//     if (savePreference) localStorage.setItem(storageKey, "1");
//   }

//   useEffect(() => {
//     function onDocPointer(e) {
//       if (!mounted) return;
//       if (popupRef.current && !popupRef.current.contains(e.target)) {
//         close(false);
//       }
//     }
//     function onKey(e) {
//       if (e.key === "Escape") close(false);
//     }

//     document.addEventListener("mousedown", onDocPointer);
//     document.addEventListener("touchstart", onDocPointer); // support touch
//     document.addEventListener("keydown", onKey);

//     return () => {
//       document.removeEventListener("mousedown", onDocPointer);
//       document.removeEventListener("touchstart", onDocPointer);
//       document.removeEventListener("keydown", onKey);
//     };
//   }, [mounted]);

//   function validate() {
//     const errs = {};
//     if (!form.name.trim()) errs.name = "Name is required";
//     if (!form.email.trim()) errs.email = "Email is required";
//     else {
//       const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!re.test(form.email)) errs.email = "Enter a valid email";
//     }
//     if (!form.mobile.trim()) errs.mobile = "Mobile is required";
//     else if (!/^[6-9]\d{9}$/.test(form.mobile))
//       errs.mobile = "Enter valid 10-digit mobile";
//     if (!form.course) errs.course = "Select a course";
//     if (!form.message.trim()) errs.message = "Please enter a message";
//     setErrors(errs);
//     return errs;
//   }

//   function handleChange(e) {
//     const { name, value } = e.target;
//     if (name === "mobile") {
//       const digits = value.replace(/\D/g, "").slice(0, 10);
//       setForm((p) => ({ ...p, mobile: digits }));
//       setErrors((prev) => {
//         const copy = { ...prev };
//         if (!digits) copy.mobile = "Mobile is required";
//         else if (!/^[6-9]\d{9}$/.test(digits))
//           copy.mobile = "Enter valid 10-digit mobile";
//         else delete copy.mobile;
//         return copy;
//       });
//       return;
//     }
//     setForm((p) => ({ ...p, [name]: value }));
//     setErrors((prev) => {
//       const copy = { ...prev };
//       delete copy[name];
//       return copy;
//     });
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     const errs = validate();
//     if (Object.keys(errs).length) {
//       const first = Object.keys(errs)[0];
//       const el = document.querySelector(`[name="${first}"]`);
//       if (el) el.focus();
//       return;
//     }

//     setSubmitting(true);
//     // simulate API call
//     await new Promise((r) => setTimeout(r, 800));
//     alert(`Enquiry sent for +91${form.mobile} (demo)`);

//     setSubmitting(false);
//     close(true);
//     setForm({ name: "", email: "", mobile: "", course: "", message: "" });
//     setErrors({});
//   }

//   // If not mounted, render nothing (this is intended behaviour).
//   if (!mounted) return null;

//   // Component rendered (mounted === true)
//   return (
//     <div
//       className={`enroll-overlay ${visible ? "show" : ""}`}
//       aria-hidden={!visible}
//     >
//       <div
//         className={`enroll-card ${visible ? "slide" : ""}`}
//         ref={popupRef}
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="enroll-title"
//       >
//         <button
//           className="enroll-close"
//           aria-label="Close"
//           onClick={() => close(true)}
//         >
//           ×
//         </button>

//         <div className="enroll-content">
//           <div className="enroll-left">
//             <h2 id="enroll-title" className="form-title">
//               <span>Enroll Now</span>
//             </h2>

//             <form className="contact-form" onSubmit={handleSubmit} noValidate>
//               <div className="form-grid">
//                 <label>
//                   <div> Full Name <span className="req">*</span></div>
//                   <input
//                     type="text"
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     data-invalid={errors.name ? "true" : "false"}
//                     placeholder="Enter Your Full Name"
//                   />
//                   {errors.name && (
//                     <div className="error-msg">{errors.name}</div>
//                   )}
//                 </label>

//                 <label>
//                   <div>Email <span className="req">*</span></div>
//                   <input
//                     name="email"
//                     type="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     data-invalid={errors.email ? "true" : "false"}
//                     placeholder="Enter Your Email"
//                   />
//                   {errors.email && (
//                     <div className="error-msg">{errors.email}</div>
//                   )}
//                 </label>

//                 <label>
//                   <div>Mobile Number <span className="req">*</span></div>
//                   <div className="mobile-wrapper">

//                     <input
//                       type="tel"
//                       name="mobile"
//                       placeholder="Enter Mobile Number"
//                       value={form.mobile}
//                       onChange={handleChange}
//                       data-invalid={errors.mobile ? "true" : "false"}
//                       inputMode="numeric"
                      
                      
//                     />
//                   </div>
//                   {errors.mobile && (
//                     <div className="error-msg">{errors.mobile}</div>
//                   )}
//                 </label>

//                 <label>
//                   <div>Courses <span className="req">*</span></div>
//                   <select
//                     name="course"
//                     value={form.course}
//                     onChange={handleChange}
//                     data-invalid={errors.course ? "true" : "false"}
//                   >
//                     <option value="" disabled>
//                       Select a course
//                     </option>
//                     {courses.slice(1).map((c, idx) => (
//                       <option key={idx} value={c}>
//                         {c}
//                       </option>
//                     ))}
//                   </select>
//                   {errors.course && (
//                     <div className="error-msg">{errors.course}</div>
//                   )}
//                 </label>
//               </div>

//               <label style={{ gridColumn: "1 / -1" }}>
//                 Message
//                 <textarea
//                   name="message"
//                   rows="4"
//                   value={form.message}
//                   onChange={handleChange}
//                   data-invalid={errors.message ? "true" : "false"}
//                   placeholder="Message"
//                 />
//                 {errors.message && (
//                   <div className="error-msg">{errors.message}</div>
//                 )}
//               </label>

//               <div className="form-actions" style={{ gridColumn: "1 / -1" }}>
//                 <button type="submit" className="btn-send" disabled={submitting}
//                 onClick={() => {
//             window.open(
//           "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
//           "_blank"
//         );
//       }}>
//                   {submitting ? "Sending..." : "Submit"}
//                 </button>
//               </div>
//             </form>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }










// // EnrollPopupFull.jsx
// import React, { useEffect, useRef, useState } from "react";
// import "../enrollpopup/EnrollPopup.css";

// // sample image (optional)
// const sampleImage = "/mnt/data/f4cf088f-3292-4605-a498-3c2344bafef0.png";

// export default function EnrollPopupFull({
//   delayMs = 2000, // show after 10 seconds by default
//   storageKey = "enroll_popup_closed",
//   ignoreStorage = false, // dev override: set to true to force-show
// }) {
//   const [mounted, setMounted] = useState(false);
//   const [visible, setVisible] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const popupRef = useRef(null);
//   const timerRef = useRef(null);
//   const prevActiveRef = useRef(null);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     mobile: "",
//     course: "",
//     message: "",
//   });
//   const [errors, setErrors] = useState({});

//   const courses = [
//     "", // placeholder
//     "Full Stack Development",
//     "Full Stack Java",
//     "Full Stack Python",
//     "UI/UX",
//     "Digital Marketing",
//     "Business Analyst",
//   ];

//   // debug: runs once — remove if you want no logs
//   useEffect(() => {
//     console.log(
//       "EnrollPopupFull: file loaded (dev log). storage flag:",
//       localStorage.getItem(storageKey)
//     );
//   }, [storageKey]);


//   useEffect(() => {
//   timerRef.current = setTimeout(() => {
//     prevActiveRef.current = document.activeElement;
//     setMounted(true);
//     requestAnimationFrame(() => setVisible(true));
//   }, delayMs);

//   return () => clearTimeout(timerRef.current);
// }, [delayMs]);


//   function close() {
//     setVisible(false);
//     // match longest transition in CSS (360ms)
//     setTimeout(() => {
//       setMounted(false);
//       if (prevActiveRef.current && prevActiveRef.current.focus) {
//         prevActiveRef.current.focus();
//       }
//     }, 360);
//   }

//   useEffect(() => {
//     function onDocPointer(e) {
//       if (!mounted) return;
//       if (popupRef.current && !popupRef.current.contains(e.target)) {
//         close(false);
//       }
//     }
//     function onKey(e) {
//       if (e.key === "Escape") close(false);
//     }

//     document.addEventListener("mousedown", onDocPointer);
//     document.addEventListener("touchstart", onDocPointer); // support touch
//     document.addEventListener("keydown", onKey);

//     return () => {
//       document.removeEventListener("mousedown", onDocPointer);
//       document.removeEventListener("touchstart", onDocPointer);
//       document.removeEventListener("keydown", onKey);
//     };
//   }, [mounted]);

//   function validate() {
//     const errs = {};
//     if (!form.name.trim()) errs.name = "Name is required";
//     if (!form.email.trim()) errs.email = "Email is required";
//     else {
//       const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!re.test(form.email)) errs.email = "Enter a valid email";
//     }
//     if (!form.mobile.trim()) errs.mobile = "Mobile is required";
//     else if (!/^[6-9]\d{9}$/.test(form.mobile))
//       errs.mobile = "Enter valid 10-digit mobile";
//     if (!form.course) errs.course = "Select a course";
//     if (!form.message.trim()) errs.message = "Please enter a message";
//     setErrors(errs);
//     return errs;
//   }

//   function handleChange(e) {
//     const { name, value } = e.target;
//     if (name === "mobile") {
//       const digits = value.replace(/\D/g, "").slice(0, 10);
//       setForm((p) => ({ ...p, mobile: digits }));
//       setErrors((prev) => {
//         const copy = { ...prev };
//         if (!digits) copy.mobile = "Mobile is required";
//         else if (!/^[6-9]\d{9}$/.test(digits))
//           copy.mobile = "Enter valid 10-digit mobile";
//         else delete copy.mobile;
//         return copy;
//       });
//       return;
//     }
//     setForm((p) => ({ ...p, [name]: value }));
//     setErrors((prev) => {
//       const copy = { ...prev };
//       delete copy[name];
//       return copy;
//     });
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     const errs = validate();
//     if (Object.keys(errs).length) {
//       const first = Object.keys(errs)[0];
//       const el = document.querySelector(`[name="${first}"]`);
//       if (el) el.focus();
//       return;
//     }

//     setSubmitting(true);
//     // simulate API call
//     await new Promise((r) => setTimeout(r, 800));
//     alert(`Enquiry sent for +91${form.mobile} (demo)`);

//     setSubmitting(false);
//     close(true);
//     setForm({ name: "", email: "", mobile: "", course: "", message: "" });
//     setErrors({});
//   }

//   // If not mounted, render nothing (this is intended behaviour).
//   if (!mounted) return null;

//   // Component rendered (mounted === true)
//   return (
//     <div
//       className={`enroll-overlay ${visible ? "show" : ""}`}
//       aria-hidden={!visible}
//     >
//       <div
//         className={`enroll-card ${visible ? "slide" : ""}`}
//         ref={popupRef}
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="enroll-title"
//       >
//         <button
//           className="enroll-close"
//           aria-label="Close"
//           onClick={() => close()}
//         >
//           ×
//         </button>

//         <div className="enroll-content">
//           <div className="enroll-left">
//             <h2 id="enroll-title" className="form-title">
//               <span>Enroll Now</span>
//             </h2>

//             <form className="contact-form" onSubmit={handleSubmit} noValidate>
//               <div className="form-grid">
//                 <label>
//                   <div> Full Name <span className="req">*</span></div>
//                   <input
//                     type="text"
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     data-invalid={errors.name ? "true" : "false"}
//                     placeholder="Enter Your Full Name"
//                   />
//                   {errors.name && (
//                     <div className="error-msg">{errors.name}</div>
//                   )}
//                 </label>

//                 <label>
//                   <div>Email <span className="req">*</span></div>
//                   <input
//                     name="email"
//                     type="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     data-invalid={errors.email ? "true" : "false"}
//                     placeholder="Enter Your Email"
//                   />
//                   {errors.email && (
//                     <div className="error-msg">{errors.email}</div>
//                   )}
//                 </label>

//                 <label>
//                   <div>Mobile Number <span className="req">*</span></div>
//                   <div className="mobile-wrapper">

//                     <input
//                       type="tel"
//                       name="mobile"
//                       placeholder="Enter Mobile Number"
//                       value={form.mobile}
//                       onChange={handleChange}
//                       data-invalid={errors.mobile ? "true" : "false"}
//                       inputMode="numeric"
                      
                      
//                     />
//                   </div>
//                   {errors.mobile && (
//                     <div className="error-msg">{errors.mobile}</div>
//                   )}
//                 </label>

//                 <label>
//                   <div>Courses <span className="req">*</span></div>
//                   <select
//                     name="course"
//                     value={form.course}
//                     onChange={handleChange}
//                     data-invalid={errors.course ? "true" : "false"}
//                   >
//                     <option value="" disabled>
//                       Select a course
//                     </option>
//                     {courses.slice(1).map((c, idx) => (
//                       <option key={idx} value={c}>
//                         {c}
//                       </option>
//                     ))}
//                   </select>
//                   {errors.course && (
//                     <div className="error-msg">{errors.course}</div>
//                   )}
//                 </label>
//               </div>

//               <label style={{ gridColumn: "1 / -1" }}>
//                 Message
//                 <textarea
//                   name="message"
//                   rows="4"
//                   value={form.message}
//                   onChange={handleChange}
//                   data-invalid={errors.message ? "true" : "false"}
//                   placeholder="Message"
//                 />
//                 {errors.message && (
//                   <div className="error-msg">{errors.message}</div>
//                 )}
//               </label>

//               <div className="form-actions" style={{ gridColumn: "1 / -1" }}>
//                 <button type="submit" className="btn-send" disabled={submitting}
//                 onClick={() => {
//             window.open(
//           "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
//           "_blank"
//         );
//       }}>
//                   {submitting ? "Sending..." : "Submit"}
//                 </button>
//               </div>
//             </form>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }


















import React, { useEffect, useRef, useState } from "react";
import "../enrollpopup/EnrollPopup.css";

export default function EnrollPopupFull({ onClose }) {
  const [visible, setVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const popupRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const courses = [
    "",
    "Full Stack Development",
    "Full Stack Java",
    "Full Stack Python",
    "UI/UX",
    "Digital Marketing",
    "Data Analyst",
  ];

  // trigger animation when mounted by parent
  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  function close() {
    setVisible(false);
    setTimeout(() => {
      onClose(); // tell parent to show next popup
    }, 360); // match CSS transition duration
  }

  useEffect(() => {
    function onDocPointer(e) {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        close();
      }
    }

    function onKey(e) {
      if (e.key === "Escape") close();
    }

    document.addEventListener("mousedown", onDocPointer);
    document.addEventListener("touchstart", onDocPointer);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDocPointer);
      document.removeEventListener("touchstart", onDocPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function validate() {
    const errs = {};

    if (!form.name.trim()) errs.name = "Name is required";

    if (!form.email.trim()) errs.email = "Email is required";
    else {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(form.email)) errs.email = "Enter a valid email";
    }

    if (!form.mobile.trim()) errs.mobile = "Mobile is required";
    else if (!/^[6-9]\d{9}$/.test(form.mobile))
      errs.mobile = "Enter valid 10-digit mobile";

    if (!form.course) errs.course = "Select a course";
    if (!form.message.trim()) errs.message = "Please enter a message";

    setErrors(errs);
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "mobile") {
      const digits = value.replace(/\D/g, "").slice(0, 10);
      setForm((p) => ({ ...p, mobile: digits }));

      setErrors((prev) => {
        const copy = { ...prev };
        if (!digits) copy.mobile = "Mobile is required";
        else if (!/^[6-9]\d{9}$/.test(digits))
          copy.mobile = "Enter valid 10-digit mobile";
        else delete copy.mobile;
        return copy;
      });

      return;
    }

    setForm((p) => ({ ...p, [name]: value }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const errs = validate();
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      const el = document.querySelector(`[name="${first}"]`);
      if (el) el.focus();
      return;
    }

    setSubmitting(true);

    await new Promise((r) => setTimeout(r, 800));

    window.open(
      "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
      "_blank"
    );

    setSubmitting(false);
    close();

    setForm({
      name: "",
      email: "",
      mobile: "",
      course: "",
      message: "",
    });

    setErrors({});
  }

  return (
    <div className={`enroll-overlay ${visible ? "show" : ""}`}>
      <div
        className={`enroll-card ${visible ? "slide" : ""}`}
        ref={popupRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enroll-title"
      >
        <button
          className="enroll-close"
          aria-label="Close"
          onClick={close}
        >
          ×
        </button>

        <div className="enroll-content">
          <div className="enroll-left">
            <h2 id="enroll-title" className="form-title">
              <span>Enroll Now</span>
            </h2>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">

                <label>
                  <div>Full Name <span className="req">*</span></div>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    data-invalid={errors.name ? "true" : "false"}
                    placeholder="Enter Your Full Name"
                  />
                  {errors.name && <div className="error-msg">{errors.name}</div>}
                </label>

                <label>
                  <div>Email <span className="req">*</span></div>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    data-invalid={errors.email ? "true" : "false"}
                    placeholder="Enter Your Email"
                  />
                  {errors.email && <div className="error-msg">{errors.email}</div>}
                </label>

                <label>
                  <div>Mobile Number <span className="req">*</span></div>
                  <div className="mobile-wrapper">
                    <input
                      type="tel"
                      name="mobile"
                      placeholder="Enter Mobile Number"
                      value={form.mobile}
                      onChange={handleChange}
                      data-invalid={errors.mobile ? "true" : "false"}
                      inputMode="numeric"
                    />
                  </div>
                  {errors.mobile && <div className="error-msg">{errors.mobile}</div>}
                </label>

                <label>
                  <div>Courses <span className="req">*</span></div>
                  <select
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    data-invalid={errors.course ? "true" : "false"}
                  >
                    <option value="" disabled>
                      Select a course
                    </option>
                    {courses.slice(1).map((c, idx) => (
                      <option key={idx} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.course && <div className="error-msg">{errors.course}</div>}
                </label>

              </div>

              <label style={{ gridColumn: "1 / -1" }}>
                Message
                <textarea
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  data-invalid={errors.message ? "true" : "false"}
                  placeholder="Message"
                />
                {errors.message && (
                  <div className="error-msg">{errors.message}</div>
                )}
              </label>

              <div className="form-actions" style={{ gridColumn: "1 / -1" }}>
                <button
                  type="submit"
                  className="btn-send"
                  disabled={submitting}
                >
                  {submitting ? "Sending..." : "Submit"}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
