// Hero.jsx
import React, { useState, useEffect } from 'react';
import '../homehero/hero.css';
import "../common_css/Common1.css"
import "../common_css/Common.css"
import { useParams } from 'react-router-dom';

// social images 
import Google from "../../assets/image/Google.png";
import Justdial from "../../assets/image/justdial.png";
import Facebook from "../../assets/image/Vector.png";
import Sulekha from "../../assets/image/Sulekha-logo.png";
import Trustpilot from "../../assets/image/trust-pilot.png";
import Homehero from '../../assets/image/homehero.png';
import Heroimg from '../../assets/image/heroimage.png';
// icon
import { FaStar } from 'react-icons/fa';
// data
import Coursedata from '../course/coursedata';
import Heroicon1 from '../../assets/image/4261.png';
import Heroicon2 from '../../assets/image/4251.png';
import Heroicon3 from '../../assets/image/4271.png';
import Heroicon4 from '../../assets/image/4241.png';

const studentStats = [
  { id: 1, icon: Heroicon1, number: "1000+", label: "Students Trained " },
  { id: 2, icon: Heroicon2, number: "90%", label: "Interview Success Rate" },
  { id: 3, icon: Heroicon4, number: "200+", label: "Hours of Practical Training" },
  { id: 4, icon: Heroicon3, number: "₹3.5L", label: "Average Salary Range of Placed Students" },
];

export default function Hero() {
  const [place, setPlace] = useState([]);
  useEffect(() => {
    setPlace(Coursedata);
  }, []);

  // to get id
  const { id } = useParams();

  const defaultCourse = {
    mainhead: "Best Software Training Institute In Chennai - Code99 IT Academy",
    heropara:
      "Recognized as a Best software training institute in Chennai, Code99 IT Academy provides future-focused IT programs crafted for beginners and career switchers. With our ₹2,500/- monthly fee, practical 4-month course structure, and strong placement assistance, students receive the perfect balance of affordability, quality, and industry readiness. Our offline training model, resume preparation, mock interviews, and expert-led classes in Full Stack, Java, Python, Digital Marketing with AI, and UI/UX equip you with everything needed to secure your first IT job faster.",
    subhead: "Code99 IT Academy - Learn. Build. Succeed",
  };

  // images for herosection 
  const defaultImg = [
    { id: 1, image: Homehero },
    { id: 2, image: Heroimg },
  ];
  const course = Array.isArray(Coursedata) ? Coursedata.find(item => item.slug === id) : null;
console.log('found course =', course);

  const defaultOne = defaultImg[0];
  const defaultTwo = defaultImg[1];

  // Use course values when available, otherwise fall back call the default values
  const heroSubhead = course?.subhead || defaultCourse.subhead;
  const heroMainhead = course?.mainhead || defaultCourse.mainhead;
  const heroHeropara = course?.heropara || defaultCourse.heropara;

// here we fetch which image to display for home and course
  const heroImage = course ? defaultTwo.image : defaultOne.image ;

  return (
    <div>
        
      <section className="hero">
        <div className="hero-inner" style={{ display: "flex" }}>
          {/* LEFT: text */}
          <div className="hero-left">
            <p className="eyebrow">{heroSubhead}</p>

            <h1 className="hero-title">
              {heroMainhead}
            </h1>

            <p className="hero-sub text-15">
              {heroHeropara}
            </p>

            <div className="hero-cta">
              <button style={{ marginBottom:'15px', marginTop:'15px'}} className="btn enroll"
              onClick={() => {
        window.open(
          "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
          "_blank"
        );
      }}
              >Enroll</button>
              {/* <button className="btn outline">View syllabus</button> */}
            </div>

            <div className="ratings-row">
              <ul className="ratings-list">

                <li className="rating-soc">
                  <img src={Google} alt="Google" className="social-icon" />
                  <div className="rating-social">
                    <p style={{color:'black', fontSize:'15PX', fontWeight:'500'}}>
                      4.9/5 <FaStar className="fastarted-1" />
                    </p>
                  </div>
                </li>

                <li className="rating-soc">
                  <img src={Justdial} alt="Justdial" className="social-icon" />
                  <div className="rating-social">
                    <p style={{color:'black', fontSize:'15PX', fontWeight:'500'}}>
                      4.9/5 <FaStar className="fastarted-1" />
                    </p>
                  </div>
                </li>

                <li className="rating-soc">
                  <img src={Sulekha} alt="Sulekha" className="social-icon" />
                  <div className="rating-social">
                    <p style={{color:'black', fontSize:'15PX', fontWeight:'500'}}>
                      4.9/5 <FaStar className="fastarted-1" />
                    </p>
                  </div>
                </li>

                <li className="rating-soc">
                  <img src={Trustpilot} alt="Trustpilot" className="social-icon" />
                  <div className="rating-social">
                    <p style={{color:'black', fontSize:'15PX', fontWeight:'500'}}>
                      4.9/5 <FaStar className="fastarted-1" />
                    </p>
                  </div>
                </li>

                <li className="rating-soc">
                  <img src={Facebook} alt="Facebook" className="social-icon" />
                  <div className="rating-social" >
                    <p style={{color:'black', fontSize:'15PX', fontWeight:'500'}}>
                      4.9/5 <FaStar className="fastarted-1" />
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT: hero image + floating badges */}
          <div className="hero-right">
            <div className="hero-frame">
              <img src={heroImage} alt="hero" className='hero-sect-img'   style={{marginTop: course ? "28px" : "0px" }}/>
            </div>
          </div>
        </div>

        {/* BOTTOM stats bar */}
        <section className="detail-bar">
          <div className="detail">
            {studentStats.map((item) => (
              <div key={item.id} className="detail-card">
                <div style={{ display: "flex", gap: "10px", margin: "0px" }} className="detail-shows">
                  {/* image */}
                  <div className="detail-icons" >
                    <img src={item.icon} className="snap_icon" alt="" />
                  </div>
                  {/* description */}
                  <div className="detail-flexs" >
                    <div className="detail-num">{item.number}</div>
                    <div className="detail-sub">{item.label}</div>
                  </div>
                </div>
                {/* start line */}
                <div className="detail-lines" style={{ marginRight: '5%' }} />
              </div>
            ))}
          </div>
        </section>

      </section>
     
    </div>
  );
}