
// --------------------------------------------------------------------------
import React, { useRef, useEffect, useState, useLayoutEffect } from "react";
import "./reviews.css";
import Tcs from '../../assets/placement_images/company/tcs.png';
import Aditya from '../../assets/placement_images/company/aditya.png';
import Adzo from '../../assets/placement_images/company/adzo.png';
import Aspire from '../../assets/placement_images/company/aspire.png';
import Atom from '../../assets/placement_images/company/atom.png';
import Atriowings from '../../assets/placement_images/company/atriowing.png';
import Bigthinkcode from '../../assets/placement_images/company/bigthinkcode.png';
import Bluecroc from '../../assets/placement_images/company/blue-croc.png';
import Botspot from '../../assets/placement_images/company/botspot.png';

import Calsoft from '../../assets/placement_images/company/calsoft.png';
import Capai from '../../assets/placement_images/company/cap-ai.png';
import Cloverbridge from '../../assets/placement_images/company/cloverbridge-technology.png';
// import Code99 from '../../assets/placement_images/company/code99.png';
import Cognitivemobile from '../../assets/placement_images/company/cognitivemobile.png'
import Cwp from '../../assets/placement_images/company/cwp.png';
import Dhl from '../../assets/placement_images/company/dhl.png';
import Digidaily from '../../assets/placement_images/company/digidaily.png';
import Genxthofo from '../../assets/placement_images/company/hcl.png';
import Ideas2it from '../../assets/placement_images/company/ideas-2it.png';
import Itkrish from '../../assets/placement_images/company/itkrish.png';
import Izeoninnovative from '../../assets/placement_images/company/izeon-innovative.png';

import Levantare from '../../assets/placement_images/company/levantare.png';
import Lookindigital from '../../assets/placement_images/company/lookin-digital.png';
import Loudsyhapse from '../../assets/placement_images/company/loudsyhapse.png';
import Maynee from '../../assets/placement_images/company/maynee.png';
import Mfm from '../../assets/placement_images/company/mfm.png';
import Minar from '../../assets/placement_images/company/minar.png';
import Neuranx from '../../assets/placement_images/company/neuranx.png';
import nutmeg from '../../assets/placement_images/company/nutmeg.png';
import Pomegranates from '../../assets/placement_images/company/pomegranates.png';
import Puthiyathalamuari from '../../assets/placement_images/company/puthiya-thalamuari.png';
import raven from '../../assets/placement_images/company/raven.png';
import Shortfundly from '../../assets/placement_images/company/shortfundly.png';
import St from '../../assets/placement_images/company/st.png';
import Staar from '../../assets/placement_images/company/staar.png';
// import Straive from '../../assets/placement_images/company/straive.png';
// import Techvaseegrah from '../../assets/placement_images/company/tech-vaseegrah.png';
// import Thaagamfoundation from '../../assets/placement_images/company/thaagam-foundation.png'
// import Vcodez from '../../assets/placement_images/company/vcodez.png';
// import Zidio from '../../assets/placement_images/company/zidio.png';
// import Img60 from '../../assets/placement_images/company/60.png'

// social media images (your existing imports)
import Google from "../../assets/image/Google.png";
// import Backimg from "../../assets/ReviewsImgs/Student-review.svg";
// import Zoho from "../../assets/image/zoho.png";
// import Accenture from "../../assets/image/accenture.png";
// import Myntra from "../../assets/image/myntra.png";
// import Amazon from "../../assets/image/amazon.png";
// import Cognizant from "../../assets/image/cognizant.png";
// import Shopee from "../../assets/image/Shopee.png";
import { FaStar } from "react-icons/fa";
import { useParams } from "react-router-dom";
import Reviewsdata from "./reviewsdata"; // your nested data file (courses -> reviews)
import Coursedata from "../course/coursedata";


import "../common_css/Common1.css"

export default function Reviews() {
  const partners = [
      { id: 1, name: "Tcs", logo: Tcs },
      { id: 2, name: "Aditya", logo: Aditya },
      { id: 3, name: "Adzo", logo: Adzo },
      { id: 4, name: "Aspire", logo: Aspire },
      { id: 5, name: "Atom", logo: Atom },
      { id: 6, name: "Atriowings", logo: Atriowings },
      { id: 7, name: "Bigthinkcode", logo: Bigthinkcode},
      { id: 8, name: "Bluecroc",  logo:   Bluecroc },
      { id: 9, name: "Botspot",  logo:  Botspot },
      { id: 10, name: "Calsoft",  logo:  Calsoft  },
      { id: 11, name: "Capai",  logo:  Capai },
      { id: 12, name: "Cloverbridge",  logo:   Cloverbridge},
      { id: 13, name: "Cognitivemobile",  logo:   Cognitivemobile},
      { id: 14, name: "Cwp",  logo:   Cwp},
      { id: 15, name: "Dhl",  logo:   Dhl},
      { id: 16, name: "Digidaily",  logo:  Digidaily },
      { id: 17, name: "Genxthofo", logo:   Genxthofo},
      { id: 18, name: "Ideas2it", logo:   Ideas2it},
      { id: 19, name: "Itkrish", logo:   Itkrish},
      { id: 20, name: "Izeoninnovative",  logo:   Izeoninnovative},
      { id: 21, name: "Levantare",  logo:  Levantare },
      { id: 22, name: "Lookindigital",  logo:   Lookindigital},
      { id: 23, name: "Loudsyhapse",  logo:   Loudsyhapse},
      { id: 24, name: "Maynee",  logo:  Maynee },
      { id: 25, name: "Mfm",  logo:   Mfm},
      { id: 26, name: "Minar", logo:  Minar },
      { id: 27, name: "Neuranx",  logo:   Neuranx},
      { id: 28, name: "nutmeg",  logo:  nutmeg },
      { id: 29, name: "Pomegranates",  logo:   Pomegranates},
      // { id: 30,  logo:   Puthiyathalamuari},
      { id: 31, name: "raven",  logo:  raven },
      { id: 32, name: "Shortfundly",  logo: Shortfundly  },
      { id: 33, name: "St",  logo:  St },
      { id: 34, name: "Staar",  logo:  Staar  },
    ];
  // ---------- DEFAULT REVIEWS (used only when NO course id in route) ----------
  const DEFAULT_REVIEWS = [
    { id: "d1", studentName: "Jenifer Sandhanraj", reviews: "I recently joined at code 99 IT academy (Full Stack Python) course.It was a wonderful experience.  The teaching style is simple yet effective, which makes learning enjoyable and engaging.And they give a tasks on daily basis,that I like the most is that the class is very affordable comparing to other academies. I truly feel that I am gaining a lot of knowledge and value here, and I would definitely recommend this class to others.", profile: "https://lh3.googleusercontent.com/a-/ALV-UjUeFxGF-nIcBo-CRPFmGXd1e-D7QMsvSXxrNkRGojWGmTlNUog=w36-h36-p-rp-mo-br100" },
     {
            id:"d2",
            studentName: "P Pravin",
            profile: "https://lh3.googleusercontent.com/a-/ALV-UjWGeDVuUfpj25xl7DJLUQkkegEH-o9vMKbn_4yuoXAOTGVFw5M=w36-h36-p-rp-mo-br100",
            reviews:"I had a great experience at Code 99 IT Academy, Chennai! I joined through a Instagram referral and chose the Python Development course. The fees are very affordable, and the staff are friendly and supportive. They give daily tasks that really help improve our skills and confidence. It’s a great place to learn and grow in the IT field.",
        },{ id: "d3", studentName: "Karthik", reviews: "Iam Karthik iam currently pursuing my full stack web development.  I came here throught my  friend circle . The fee of course is so affordable so I choose here to take my Full stack web development. And now is going great and useful of my  future careers.i definitely suggest to my juniors and friends to join the course", profile:  "https://lh3.googleusercontent.com/a-/ALV-UjWWupfzgDbiD2tQRLocl4J8G9n7vPYGqF6f6FYG-Oqo3m9jiLqEyQ=w72-h72-p-rp-mo-br100" },
    { id: "d4", studentName: "Ishwarya ishu", reviews: "I'm doing a Full Stack Web development course in this academy. Course fees are very affordable. Class atmosphere is good. Trainer explaining the concept with real time examples. I like the teaching style. I recommend this course to even beginners with no prior coding. They starts from basics and assign task everyday based on what we have learned.", profile:"https://lh3.googleusercontent.com/a-/ALV-UjW962iCesN9P0rZhjAvZNSiCbwDMv1ZLnrg_R8wpPPqNCUnq2U=w72-h72-p-rp-mo-br100"},
     {
            id:"d5",
            studentName: "Ajith Kumar",
            profile: "https://lh3.googleusercontent.com/a-/ALV-UjV234_N5CaUAINsSSQXohGJGqpi7_68W28pwwhwRAypuQbUjqI2=w36-h36-p-rp-mo-br100",
            reviews:"I am visiting by Instagram...I joining full stack python... The best coaching this academy... other code99 it academy in Chennai one of the best fees structure in this academy..",
        },
       { id:"d6", studentName: "Aswath", profile: "https://lh3.googleusercontent.com/a-/ALV-UjUXxMEVZ3n3k4Z4G-yzpFj7LVJaSeeWcrHTRkfxRpXPXuw9tufG=w72-h72-p-rp-mo-br100", reviews:"Naa Inga insta pathu tha Code 99 IT Academy join pannen Affordable fees and good maintenance Teaching is good 👍 i'm doing Full Stack web development course here" },
        { id:"d7", studentName: "Nanthini Santhi", profile: "https://lh3.googleusercontent.com/a-/ALV-UjU8GwABsZ1fnWthcozrUKD9W5JDZ84SxPcRI-7FHRRnxjSAUNQI=w72-h72-p-rp-mo-br100", reviews:"I appreciated the focus on real-world applications and industry best practices. The course also provided valuable resources and support for further learning and career development.Overall, I highly recommend the Full Stack Web development course to anyone looking to start or advance their career in web development. It's a great investment in your skills and future." },
   
    // { id: "d8", studentName: "Nisha", reviews: "Mock interviews were very helpful.", profile: null },
    // { id: "d9", studentName: "Mani", reviews: "Good learning environment.", profile: null },
    // { id: "d10", studentName: "Divya", reviews: "Perfect for beginners.", profile: null },
      { id:"d8", studentName: "Saimani Thiru", profile: "https://lh3.googleusercontent.com/a/ACg8ocIdDsJY7_N2I5-sMN9zg0MymjxD5cQlMqKfWCCg8It_NG_XfA=w72-h72-p-rp-mo-br100", reviews:"I saw the instagram reels and I joined Code99 IT Academy in Chennai for the UI/UX course. The fee structure is very affordable compared to other institutes. The teaching style is clear and easy to follow, and the tasks given are very comfortable and practical. Overall, a great place to learn UI/UX with supportive guidance." },
        { id:"d9", studentName: "sunil B", profile: "https://lh3.googleusercontent.com/a-/ALV-UjU9QG1ToByB7adtd8Ov__LTftXfMS38dT0KciXKwYY9PH0p_hoV=w72-h72-p-rp-mo-ba3-br100", reviews:"One of the best institute code 99 for me.proud to be a part of this great institute i chose an ui/ux course and Im getting new experience about it so, im highly recommend to code 99 academy!" },
    { id:"d10", studentName: "Dinesh K", profile: "https://lh3.googleusercontent.com/a/ACg8ocIEpkffTlHNwRvcrhK9Bz8koEdsZc-tl7ULFEYcoIjwN6mD=w36-h36-p-rp-mo-br100", reviews:"Iam studying at Digital marketing course in code99. Because of affordable price . Teaching methods is very Well and highly recommend." },
        { id:"d11", studentName: "Boopathi Sivan", profile: "https://lh3.googleusercontent.com/a-/ALV-UjUREU1-KAFvlv9BDkVI-mIi56E5qSQnowXuykjjv608-JQ3AUgU=w72-h72-p-rp-mo-br100", reviews:"I recently search for a UX/UI designing course. I see on Instagram for a code 99 IT academy. I am join the academy.   Teaching on friendly and clearly and fees structure was a very affordable" },
        
   
  ];

  const marqueeList = [...partners, ...partners];

  // slide refs + state
  const trackRef = useRef(null);
  const activeIndRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // animation timing (tweak as needed)
  const moveDuration = 900; // ms for transition
  const pauseDuration = 2500; // ms pause between slides
  const gap = 22; // px gap used when calculating width (if needed in CSS)

  // get course id from route
  const { id } = useParams();
  const normalizedId = id == null ? null : String(id);

  // ---------- SELECT SLIDES SOURCE (NO MERGE/NO SHUFFLE) ----------
  // If id present, try to find that course in Reviewsdata (course objects that include a `reviews` array)
  const foundCourseObj = normalizedId != null ? Reviewsdata.find((c) => String(c.id) === String(normalizedId)) : null;

  let slidesSource;
  if (foundCourseObj && Array.isArray(foundCourseObj.reviews) && foundCourseObj.reviews.length) {
    // show reviews for the selected course (last 6)
    slidesSource = foundCourseObj.reviews
      .slice(-6)
      .map((r, i) => ({
        ...r,
        _courseId: foundCourseObj.id,
        // _courseName: foundCourseObj.name || foundCourseObj.course || "",
        _courseName: foundCourseObj.name || foundCourseObj.course || "",
_courseName: foundCourseObj.reviewpara,
        id: r.id ?? `r-${i}`,
      }));
  } else {
    // NO id -> use ONLY DEFAULT_REVIEWS (no merge, no shuffle)
    slidesSource = DEFAULT_REVIEWS.map((r, i) => ({
      ...r,
      id: r.id ?? `d-${i}`,
      _courseId: null,
      _courseName: "",
    }));
  }

  const slides = Array.isArray(slidesSource) ? slidesSource : [];
const course = Coursedata.find((item) => item.slug === id) || {
  name: "Institute",
  reviewpara:
    "Offline students love Code99 IT Academy for its practical training, friendly mentors, and real project exposure that builds strong confidence. Their honest reviews highlight how the academy delivers real skills, clarity, and career growth. If you’re planning to learn an IT course, choosing Code99 IT Academy, Chennai is the smartest and most reliable choice."
};
 
  // safely compute slide width (returns 0 if not ready)
  const getSlideWidth = () => {
    const el = trackRef.current;
    const children = el?.children;
    if (!children || children.length === 0) return 0;
    const firstChild = children[0];
    const rect = firstChild.getBoundingClientRect();
    return rect.width + gap;
  };

  // moveTo performs DOM transform with safe checks
  const moveTo = (i) => {
    if (!trackRef.current || slides.length === 0) return;
    const total = slides.length;
    const newIndex = ((i % total) + total) % total; // positive modulo
    const slideWidth = getSlideWidth();
    setIndex(newIndex);

    // apply transform and transition
    trackRef.current.style.transition = `transform ${moveDuration}ms cubic-bezier(.22,.9,.36,1)`;
    trackRef.current.style.transform = `translateX(${-slideWidth * newIndex}px)`;
  };

  // auto slider using timeout (avoids setInterval state closure issues)
  useEffect(() => {
    if (isHovered || slides.length <= 1) return; // don't auto slide on hover or if only 1 slide

    const timeout = setTimeout(() => {
      moveTo(index + 1);
    }, pauseDuration + moveDuration);

    return () => clearTimeout(timeout);
  }, [index, isHovered, slides.length]); // re-run when index or hover changes

  // if slides change (course switched), reset index and transform
  useEffect(() => {
    setIndex(0);
    if (trackRef.current) {
      trackRef.current.style.transition = "none";
      trackRef.current.style.transform = `translateX(0px)`;
      // force reflow so later transitions work
      void trackRef.current.offsetWidth;
    }
  }, [id, slides.length]);

  // active indicator animation restart (optional)
  useLayoutEffect(() => {
    const el = activeIndRef.current;
    if (!el) return;
    el.classList.remove("active");
    void el.offsetWidth;
    el.classList.add("active");
  }, [index]);

  // helper: safe profile fallback
  const profileFallback =
    "data:image/svg+xml;charset=UTF-8,<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36'><rect width='100%' height='100%' fill='%23ddd'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='10' fill='%23666'>user</text></svg>";

  // If slides is empty, show friendly fallback UI
  const renderSlidesArray = slides.length ? [...slides, ...slides] : [];


  return (
    <div className="tp-root">
      <section className="tp-hero">
        <div className="tp-hero-inner">
          <h2 className="tp-title">What Our Students Say About {course.name} Training in Chennai </h2>
          <p className="tp-sub">{course.reviewpara || "See how our offline approach helps you learn better and get hired faster."}</p>

          {slides.length === 0 ? (
            <div className="no-reviews-block">
              <p>We couldn't find reviews right now. Please check back or select a course.</p>
            </div>
          ) : (
            <div
              className="viewport"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              aria-label="student reviews slider"
            >
              <div className="track" ref={trackRef}>
                {/* Render slides (duplicated for seamless feel). Only renders if slides exist */}
                {renderSlidesArray.map((t, i) => {
                  const idx = slides.length ? i % slides.length : 0;
                  const slide = slides[idx];
                  // unique key: prefer course+id; fallback to index
                  const uniqueKey = `${slide._courseId || id || "def"}-${slide.id || idx}-${i}`;
                  return (
                    <div key={uniqueKey} className="tp-card slide" style={{ minWidth: "350px", height: "270px" }}>
                      <div className="tp-avatar-bg" />
                      <img
                        src={slide.profile || profileFallback}
                        alt={slide.studentName || "Student"}
                        className="tp-avatar"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = profileFallback;
                        }}
                      />
                      {/* Optional rating */}
                      <div className="tp-rating">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <FaStar key={s} className="fastarted" />
                        ))}
                        <img src={Google} className="google-icon" alt="google" />
                      </div>
                      {/* some older data uses field 'reviews' for the text */}
                      <p className="tp-text">{slide.reviews || slide.comment || ""}</p>
                      <p className="tp-author">
                        {slide.studentName || "Anonymous"}
                        {/* optionally show course name for merged/default view */}
                        {!id && slide._courseName ? <span className="tp-course-tag"> — {slide._courseName}</span> : null}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="indicators">
            <div className="indicator" onClick={() => moveTo(index - 1)} id="prevInd" />
            <div className="indicator active" ref={activeIndRef} id="activeInd" />
            <div className="indicator" onClick={() => moveTo(index + 1)} id="nextInd" />
          </div>
        </div>

        {/* decorative faint star like shape */}
        <svg className="tp-deco" viewBox="0 0 100 100" aria-hidden>
          <g fill="#ffffff">
            <path d="M50 5 L61 39 H98 L67 60 L78 95 L50 75 L22 95 L33 60 L2 39 H39 Z" />
          </g>
        </svg>
      </section>
      


      </div>
    );
}