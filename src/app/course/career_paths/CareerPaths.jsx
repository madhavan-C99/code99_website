
// career_paths/CareerPaths.jsx
import React, { useEffect } from "react";
import "./CareerPaths.css";
import "../../common_css/Common.css";
import { useParams } from "react-router-dom";
import Coursedata from "../coursedata";

// icons
import {
  FaCode,
  FaPython,
  FaLaptopCode,
  FaUserGraduate,
  FaDatabase,
  FaPalette,
  FaMobileAlt,
  FaJava,
  FaBug,
  FaReact,
  FaRegQuestionCircle,
} from "react-icons/fa";

import { PiHandbagFill } from "react-icons/pi";
import CareerPathIcon from "../../../assets/career_paths_image.png"


// default / fallback jobs (same as your original list)
const allJobs = [
  { title: "Front-End Developer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaCode" },
  { title: "Python Developer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaPython" },
  { title: "Full Stack Developer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaLaptopCode" },
  { title: "Junior Software Engineer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaUserGraduate" },
  { title: "Backend Developer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaDatabase" },
  { title: "UI / UX Designer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaPalette" },
  { title: "Mobile App Developer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaMobileAlt" },
  { title: "Java Developer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaJava" },
  { title: "Software Tester", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaBug" },
  { title: "React Developer", salary: "Avg ₹ 3 - 4 LPA", iconKey: "FaReact" },
];

// map keys to icon components
const iconMap = {
  FaCode: CareerPathIcon,
  FaPython: CareerPathIcon,
  FaLaptopCode: CareerPathIcon,
  FaUserGraduate: CareerPathIcon,
  FaDatabase:CareerPathIcon,
  FaPalette: CareerPathIcon,
  FaMobileAlt: CareerPathIcon,
  FaJava: CareerPathIcon ,
  FaBug: CareerPathIcon ,
  FaReact: CareerPathIcon ,
};

export default function CareerPaths() {
  const { id } = useParams();
  // const course = Coursedata.find((c) => String(c.id) === String(id));
  const course = Coursedata.find(item => item.slug === id);

  useEffect(() => {
    console.log("Current Course ID:", id);
    console.log("Matched course:", course);
  }, [id, course]);

  // choose source of jobs: course.jobs (if present) else fallback allJobs
  const jobsSource = Array.isArray(course?.jobs) && course.jobs.length > 0 ? course.jobs : allJobs;

  // ensure exactly 10 items (or split evenly) — but simpler: split half/half
  const half = Math.ceil(jobsSource.length / 2);
  const leftJobs = jobsSource.slice(0, half);
  const rightJobs = jobsSource.slice(half);

  return (
    <section className="cp-section">
      <div className="cp-inner">
        <div className="common-section">
        <h2 className="common-heading">
          Career paths <span className="common-highlight">after completing</span>{" "}
          {course ? `${course.name} course in Chennai` : "this course"}
        </h2>

        <p className="common-description">{course?.pathpara ?? "See how our offline approach helps you learn better and get hired faster."}</p>
        </div>
        <div className="cp-columns">
          <div className="cp-column">
            {leftJobs.map((job, idx) => {
              // job may be from coursedata with iconKey or full object like {title, salary, iconKey}
              const iconKey = job.iconKey ?? job.icon ?? "FaRegQuestionCircle";
              const icon = iconMap[iconKey] ?? <FaRegQuestionCircle />;
              return (
                <div key={idx} className="cp-card">
                  <div className="icon-placeholder">
                    <img src={CareerPathIcon} alt="careerpath" />
                  </div>
                  <div className="cp-card-content">
                    <div className="cp-job-title">{job.title}</div>
                  </div>
                  <div className="cp-salary">{job.salary ?? ""}</div>
                </div>
              );
            })}
          </div>

          <div className="cp-column">
            {rightJobs.map((job, idx) => {
              const iconKey = job.iconKey ?? job.icon ?? "FaRegQuestionCircle";
              const icon = iconMap[iconKey] ?? <FaRegQuestionCircle />;
              return (
                <div key={idx} className="cp-card">
                  <div className="icon-placeholder">
                    <img src={CareerPathIcon} alt="careerpathicon" />
                  </div>
                  <div className="cp-card-content">
                    <div className="cp-job-title">{job.title}</div>
                  </div>
                  <div className="cp-salary">{job.salary ?? ""}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
