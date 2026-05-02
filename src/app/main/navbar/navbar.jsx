// import { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { FiMenu, FiX } from "react-icons/fi";
// import logo from "../../../assets/image/logo.png";
// import Coursedata from "../../course/coursedata";
// import "./navbar.css";

// export default function Navbar() {
//   const [open, setOpen] = useState(false); // desktop dropdown
//   const [mobileOpen, setMobileOpen] = useState(false); // mobile nav panel
//   const [mobileDropdown, setMobileDropdown] = useState(false); // mobile dropdown
//   const dropdownRef = useRef(null);

//   // Desktop dropdown close on outside click
//   useEffect(() => {
//     const handleOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   }, []);

//   // Smooth scroll for courses
//   function handleClickCourse() {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }

//   // Mobile: close navbar when any link clicks
//   const handleMobileLinkClick = () => {
//     setMobileOpen(false);
//     setMobileDropdown(false);
//     setOpen(false);
//     handleClickCourse();
//   };

//   // Mobile: toggle dropdown only (courses)
//   const handleMobileDropdownToggle = () => {
//     setMobileDropdown((p) => !p);
//   };

//   return (
//     <header className="header-nav">
//       <div className="container">
//         {/* Logo */}
//         <div className="logo-section">
//           <Link to="/">
//             <img src={logo} alt="Logo" className="logo" />
//           </Link>
//           <span className="brand-name">Code99 IT Academy</span>
//         </div>

//         {/* Desktop Navigation */}
//         <nav className="nav hide-on-mobile">
//           <Link style={{fontSize:'15px', marginTop:'6px'}} to="/" onClick={handleMobileLinkClick}>HOME</Link>
//           <div className="dropdown" ref={dropdownRef}>
//             <div style={{fontSize:'15px'}} className="dropbtn" onClick={() => setOpen((p) => !p)}>
//               COURSES {open ? "▴" : "▾"}
//             </div>
//             <div className={`dropdown-content ${open ? "show" : ""}`}>
//               {Coursedata.map((course) => (
//                 <Link
//                   key={course.id}
//                   to={`/course/${course.slug ?? course.id}`}
//                   onClick={() => { setOpen(false); handleClickCourse(); }}
//                 >
//                   {course.name}
//                 </Link>
//               ))}
//             </div>
//           </div>
//           <Link style={{fontSize:'15px', marginTop:'6px'}} to="/about" onClick={handleMobileLinkClick}>ABOUT US</Link>
//           {/* <Link style={{fontSize:'15px', marginTop:'6px'}} to="/blog" onClick={handleMobileLinkClick}>BLOG</Link> */}
//           <Link style={{fontSize:'15px', marginTop:'6px'}} to="/contact" onClick={handleMobileLinkClick}>CONTACT</Link>
//         </nav>

//         {/* Desktop Phone Button */}
//         <div className="phone-section hide-on-mobile">
//           <a href="tel:+916374510754" className="call-button"
//            onClick={() => {
//         window.open(
//           "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
//           "_blank"
//         );
//       }}
//            >
//             <span> Enroll now</span>
//           </a>
//         </div>

//         {/* Hamburger icon (shown only below 900px) */}
//         <button
//           className="hamburger show-on-mobile"
//           style={{ backgroundColor: 'white', color: 'black' }}
//           aria-label="Open menu"
//           onClick={() => setMobileOpen((prev) => !prev)}
//         >
//           {mobileOpen ? <FiX size={28} /> : <FiMenu size={28} />}
//         </button>
//       </div>

//       {/* Mobile Nav Panel */}
//       <div className={`mobile-nav-panel ${mobileOpen ? "show" : ""}`}>
//         <nav>
//           <Link to="/" onClick={handleMobileLinkClick}>HOME</Link>
//           <div className="dropdown-mobile">
//             <div className="dropbtn-mobile" onClick={handleMobileDropdownToggle}>
//               COURSES {mobileDropdown ? "▴" : "▾"}
//             </div>
//             <div className={`dropdown-content-mobile ${mobileDropdown ? "show" : ""}`}>
//               {Coursedata.map((course) => (
//                 <Link
//                   key={course.id}
//                   to={`/course/${course.slug ?? course.id}`}
//                   onClick={handleMobileLinkClick}
//                 >
//                   {course.name}
//                 </Link>
//               ))}
//             </div>
//           </div>
//           <Link to="/about" onClick={handleMobileLinkClick}>ABOUT US</Link>
//           {/* <Link to="/blog" onClick={handleMobileLinkClick}>BLOG</Link> */}
//           <Link to="/contact" onClick={handleMobileLinkClick}>CONTACT</Link>
//         </nav>
//       </div>
//     </header>
//   );
// }











import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../../../assets/image/logo.png";
import Coursedata from "../../course/coursedata";
import CoursePopup from "../../coursepopup/Coursepopup"; // ← ADD
import "./navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [showPopup, setShowPopup] = useState(false); // ← ADD
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function handleClickCourse() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const handleMobileLinkClick = () => {
    setMobileOpen(false);
    setMobileDropdown(false);
    setOpen(false);
    handleClickCourse();
  };

  const handleMobileDropdownToggle = () => {
    setMobileDropdown((p) => !p);
  };

  return (
    <>  {/* ← ADD: wrap in fragment so popup can sit outside header */}
    <header className="header-nav">
      <div className="container">
        {/* Logo */}
        <div className="logo-section">
          <Link to="/">
            <img src={logo} alt="Logo" className="logo" />
          </Link>
          <span className="brand-name">Code99 IT Academy</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="nav hide-on-mobile">
          <Link style={{fontSize:'15px', marginTop:'6px'}} to="/" onClick={handleMobileLinkClick}>HOME</Link>
          <div className="dropdown" ref={dropdownRef}>
            <div style={{fontSize:'15px'}} className="dropbtn" onClick={() => setOpen((p) => !p)}>
              COURSES {open ? "▴" : "▾"}
            </div>
            <div className={`dropdown-content ${open ? "show" : ""}`}>
              {Coursedata.map((course) => (
                <Link
                  key={course.id}
                  to={`/course/${course.slug ?? course.id}`}
                  onClick={() => { setOpen(false); handleClickCourse(); }}
                >
                  {course.name}
                </Link>
              ))}
            </div>
          </div>
          <Link style={{fontSize:'15px', marginTop:'6px'}} to="/about" onClick={handleMobileLinkClick}>ABOUT US</Link>
          {/* <Link style={{fontSize:'15px', marginTop:'6px'}} to="/blog" onClick={handleMobileLinkClick}>BLOG</Link> */}
          <Link style={{fontSize:'15px', marginTop:'6px'}} to="/contact" onClick={handleMobileLinkClick}>CONTACT</Link>
        </nav>

        {/* Desktop Phone Button */}
        <div className="phone-section hide-on-mobile">
          <button className="offer-btn" onClick={() => setShowPopup(true)}>🔥 New Offer</button> {/* ← ADD */}
          <a href="tel:+916374510754" className="call-button"
           onClick={() => {
            window.open(
              "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
              "_blank"
            );
          }}>
            <span>Enroll now</span>
          </a>
        </div>

        {/* Mobile Offer Button — visible outside hamburger */}
        <button
        className="offer-btn offer-btn-mobile-outside show-on-mobile"
        onClick={() => setShowPopup(true)}
        >
          🔥 Limited Offer
          </button>

        {/* Hamburger icon */}
        <button
          className="hamburger show-on-mobile"
          style={{ backgroundColor: 'white', color: 'black' }}
          aria-label="Open menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Panel */}
      <div className={`mobile-nav-panel ${mobileOpen ? "show" : ""}`}>
        <nav>
          <Link to="/" onClick={handleMobileLinkClick}>HOME</Link>
          <div className="dropdown-mobile">
            <div className="dropbtn-mobile" onClick={handleMobileDropdownToggle}>
              COURSES {mobileDropdown ? "▴" : "▾"}
            </div>
            <div className={`dropdown-content-mobile ${mobileDropdown ? "show" : ""}`}>
              {Coursedata.map((course) => (
                <Link
                  key={course.id}
                  to={`/course/${course.slug ?? course.id}`}
                  onClick={handleMobileLinkClick}
                >
                  {course.name}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/about" onClick={handleMobileLinkClick}>ABOUT US</Link>
          {/* <Link to="/blog" onClick={handleMobileLinkClick}>BLOG</Link> */}
          <Link to="/contact" onClick={handleMobileLinkClick}>CONTACT</Link>
          {/* <button className="offer-btn offer-btn-mobile" onClick={() => { setShowPopup(true); setMobileOpen(false); }}>🔥 Limited Offer</button> ← ADD */}
        </nav>
      </div>
    </header>

    {showPopup && <CoursePopup onClose={() => setShowPopup(false)} />} {/* ← ADD */}
    </>
  );
}