import projectData from "./projectdata";

import "./Project.css"
import "../common_css/Common.css"

export default function AllProjects() {
  const merged = projectData.flatMap(course =>
    (course.projects || []).map(p => ({
      ...p,
      _courseId: course.id,
      _courseName: course.name || course.course || ""
    }))
  );

  return (
    <section className="project-section sec-mb-60">
      <h2 className="project-heading title-30">
        All Student <span className="highlight-box-place hl-pill">Projects</span>
      </h2>

      <div className="project-grid" style={{marginTop:'30px'}}>
        {merged.map((item, index) => (
          <article
            className="project-card"
            key={index}
            onClick={() => window.open(item.youtube, "_blank")}
            style={{ cursor: "pointer" }}
          >
            {/* <div className="corner left-corner"></div> */}
            {/* <div className="corner right-corner"></div> */}

            <div className="project-img-wrap">
              <img src={item.img} alt={item.title} className="project-img" />

              <div className="img-overlay">
                <svg className="play-icon" viewBox="0 0 24 24" width="36" height="36">
                  <circle cx="12" cy="12" r="12" fill="rgba(217,217,217,0.58)" />
                  <path d="M10 8l6 4-6 4V8z" fill="#fff" />
                </svg>
              </div>
            </div>

            <h3 className="proj-title">{item.title}</h3>

            {item._courseName && (
              <div className="proj-course-tag">{item._courseName}</div>
            )}
          </article>
        ))}
      </div>

      {/* Back Button */}
      <div className="view-btn-div" style={{ textAlign: "center", marginTop: "30px" }}>
        <button
          className="view-btn"
          onClick={() => window.history.back()}
        >
          Back
        </button>
      </div>
    </section>
  );
}
