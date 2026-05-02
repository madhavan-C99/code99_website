import { useParams } from "react-router-dom";
import "./project.css";
import projectData from "./projectdata"; 
import Coursedata from "../course/coursedata"; 
import { Link } from "react-router-dom";

import "../common_css/Common.css"

export default function Project() {
  const { id } = useParams();
  const course = Coursedata.find(c => String(c.id) === String(id)) || {};
  const courseExists = Boolean(id && projectData.some(c => String(c.id) === String(id)));

  // Merge all projects with metadata
  const merged = projectData.flatMap((courseObj) =>
    (Array.isArray(courseObj.projects) ? courseObj.projects : []).map((p) => ({
      ...p,
      _courseId: courseObj.id,
      _courseName: courseObj.name || courseObj.course || "",
    }))
  );

  const primaryProjects = courseExists
    ? merged.filter((p) => p._courseId === id)
    : merged;

  const needed = 4;
  const chosen = [];
  const chosenKeys = new Set();

  function keyOf(p) {
    return `${p._courseId}::${p.id ?? p.title}`;
  }

  for (const p of primaryProjects) {
    if (chosen.length >= needed) break;
    const k = keyOf(p);
    if (!chosenKeys.has(k)) {
      chosen.push(p);
      chosenKeys.add(k);
    }
  }

  if (chosen.length < needed) {
    for (const p of merged) {
      if (chosen.length >= needed) break;
      const k = keyOf(p);
      if (!chosenKeys.has(k)) {
        chosen.push(p);
        chosenKeys.add(k);
      }
    }
  }

  const displayProjects = chosen;

  const courseMeta =
    (id && projectData.find((c) => c.id === id)) || {
      name: id ? "Course" : "Student",
      projectpara: "",
    };

  return (
    <section className="project-section">
      {console.log(projectData.id)}
      <div className="common-section">
      <h2 className="common-heading">
        Our Students – Real <span className="common-highlight">Projects. </span>Real Skills.
      </h2>
      <p className="common-description">
        At Code99 IT Academy, students develop real skills by working on real projects throughout their training. Our practical offline learning approach helps learners apply concepts, solve real-world problems, and build strong confidence. This hands-on experience improves interview performance, deepens understanding, and prepares every student for actual IT job roles with clarity and competence.
      </p>
      </div>

      <div className="project-grid">
        {displayProjects.length ? (
          displayProjects.map((item) => (
            <article
              className="project-card"
              key={`${item._courseId || "all"}-${item.id ?? item.title}`}
              onClick={() => window.open(item.youtube, "_blank")}
              style={{ cursor: "pointer" }}
            >
              {/* <div className="corner left-corner" aria-hidden="true"></div> */}
              {/* <div className="corner right-corner" aria-hidden="true"></div> */}

              <div className="project-img-wrap">
                <img src={item.img} alt={item.title} className="project-img" />
                <div className="img-overlay">
                  <svg
  width="45"
  height="45"
  viewBox="0 0 56 56"
  aria-hidden="true"
>
  {/* <!-- Outer translucent circle --> */}
  <circle
    cx="28"
    cy="28"
    r="28"
    fill="rgba(255, 255, 255, 0.5)"
  />

  {/* <!-- Inner solid white circle --> */}
  <circle
    cx="28"
    cy="28"
    r="18"
    fill="#FFFFFF"
  />

  {/* <!-- Play arrow (light gray, optically centered) --> */}
  <path
  d="M24 20L37 28L24 36V20Z"
  fill="#9E9E9E"
/>

</svg>

                </div>
              </div>

              <h3 className="proj-title" >{item.title}</h3>

              {!id && item._courseName && (
                <div className="proj-course-tag">{item._courseName}</div>
              )}
            </article>
          ))
        ) : (
          <div style={{ padding: 24 }}>No projects found.</div>
        )}
      </div>

      <div className="view-btn-pr-div" style={{ textAlign: "center"}}>
        <Link style={{textDecoration:'none'}} to="/projects" className="view-btn-pr" role="button">
          View All Student Projects
        </Link>
      </div>
    </section>
  );
}
