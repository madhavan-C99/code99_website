// company_expects/CompanyExpects.jsx
import "./CompanyExpects.css";
import "../../common_css/Common.css";

import { FaBullhorn } from "react-icons/fa";
import { useParams } from "react-router-dom";
import Coursedata from "../coursedata";
import { useEffect } from "react";
const cards = [
  {
    id: 1,
    title: "Strong Core Python Fundamentals",
    text: "At our institute, we believe in building strong foundations for your future. We combine expert guidance, real-world skills, and a supportive learning environment.",
  },
  {
    id: 2,
    title: "Problem-solving ability & algorithmic thinking",
    text: "At our institute, we believe in building strong foundations for your future. We combine expert guidance, real-world skills, and a supportive learning environment.",
  },
  {
    id: 3,
    title: "Version Control & Basic Dev-Workflow Tools",
    text: "At our institute, we believe in building strong foundations for your future. We combine expert guidance, real-world skills, and a supportive learning environment.",
  },
  {
    id: 4,
    title: "Familiarity with Python Libraries and Frameworks",
    text: "At our institute, we believe in building strong foundations for your future. We combine expert guidance, real-world skills, and a supportive learning environment.",
  },
  {
    id: 5,
    title: "Knowledge of Integration/Deployment Basics",
    text: "At our institute, we believe in building strong foundations for your future. We combine expert guidance, real-world skills, and a supportive learning environment.",
  },
  {
    id: 6,
    title: "Projects / portfolio / demonstrable work",
    text: "At our institute, we believe in building strong foundations for your future. We combine expert guidance, real-world skills, and a supportive learning environment.",
  },
];




export default function CompanyExpects() {
  // Here we fetch data from coursedata
  const { id } = useParams();
const course = Coursedata.find(item => item.slug === id);

useEffect(() => {
// helpful debug info
console.log("Current Course ID:", id);
}, [id]);


  return (
    <section className="company-expects">
      <div className="common-section">
        <h2 className="common-heading">
          What <span className="common-highlight">Companies Expect</span>  from {course.name} Freshers
          {/* What Company Expect For <span className="highlight">Freshers</span> */}
        </h2>
        <p className="common-description">
          {course.companypara}
          {/* See how our offline approach helps you learn better and get hired
          faster. See how our offline approach helps you learn better and get
          hired faster. */}
        </p>
      </div>

      <div className="columns">
        {/* LEFT COLUMN */}
        <div className="column">
          {course.fresherleft.map((c,i) => (
            <div className="card-wrap" key={i}>
              <div className="icon">

                <img src={c.ce_img} alt="example" />
              </div>
              {console.log(c)}
              {console.log("done")}
              {console.log(c.ce_img)}
          
              <div className="card fixed-height">
                <h3 className="card-title">{c.title}</h3>
                <p className="card-text">{c.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN */}
        <div className="column">
          {course.fresherright.map((c,i) => (
            <div className="card-wrap" key={i}>
              <div className="icon">

                <img src={c.ce_img} alt="example" />

              </div>
              <div className="card fixed-height">
                <h3 className="card-title">{c.title}</h3>
                <p className="card-text">{c.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
