// course_curriculum/CourseCurriculum.jsx
import React, { useState, useEffect, useRef } from "react";
import "./CourseCurriculum.css";
import "../../common_css/Common.css";
import { FiDownload } from "react-icons/fi";
import { useParams } from "react-router-dom";
import Coursedata from "../coursedata";

const CourseCurriculum = ({ courseId: propCourseId = null }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [modules, setModules] = useState([]);
  const params = useParams();
  const routeId = params?.id ?? params?.slug;
  const lookupKey = propCourseId || routeId || null;

  const course = lookupKey
    ? Coursedata.find((c) => c.slug === lookupKey || c.id === lookupKey)
    : null;

  // refs for each item (global index across both columns)
  const dottedRefs = useRef([]);
  const boxRefs = useRef([]);
  const outerDotRefs = useRef([]);

  // utility to reset refs arrays length when modules change
  useEffect(() => {
    dottedRefs.current = [];
    boxRefs.current = [];
    outerDotRefs.current = [];
  }, [modules.length]);

  useEffect(() => {
    if (!lookupKey) {
      setModules([]);
      setOpenIndex(null);
      return;
    }

    const found = Coursedata.find((c) => c.slug === lookupKey || c.id === lookupKey);
    if (!found) {
      setModules([]);
      setOpenIndex(null);
      return;
    }

    const keys = Object.keys(found)
      .filter((k) => /^description\d+$/.test(k))
      .sort((a, b) => {
        const na = parseInt(a.replace("description", ""), 10);
        const nb = parseInt(b.replace("description", ""), 10);
        return na - nb;
      });

    const built = keys.map((key, idx) => {
      const descArr = found[key];
      if (!Array.isArray(descArr) || descArr.length === 0) {
        return {
          title: `Module ${idx + 1}`,
          content: "Content coming soon.",
        };
      }
      const title = descArr.map((d) => d.title).filter(Boolean).join(" — ");
      const points = descArr.flatMap((d) => (Array.isArray(d.points) ? d.points : [])).filter(Boolean);
      const content = points.length ? points.map((p, i) => `${i + 1}. ${p}`).join("\n") : (descArr[0].content || "Details coming soon.");
      return { title: title || `Module ${idx + 1}`, content };
    });

    setModules(built.slice(0, 10));
    setOpenIndex(null);
  }, [lookupKey]);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // compute and set dotted-line heights whenever openIndex changes or on resize
  useEffect(() => {
    const DEFAULT_HEIGHT = 85; // fallback default dotted length for closed state
    // set all dotted lines to default first
    dottedRefs.current.forEach((d) => {
      if (d) d.style.height = `${DEFAULT_HEIGHT}px`;
    });

    if (openIndex === null) return;

    const recompute = () => {
      const outer = outerDotRefs.current[openIndex];
      const box = boxRefs.current[openIndex];
      const dotted = dottedRefs.current[openIndex];
      if (!outer || !box || !dotted) return;

      // compute the distance from the bottom of the outer-dot to the bottom of the module box
      // requestAnimationFrame ensures DOM layout is settled (expanded content rendered)
      requestAnimationFrame(() => {
        const outerRect = outer.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();
        // small padding so dotted line extends a few px below the bottom
        let newHeight = Math.round(boxRect.bottom - outerRect.bottom + 8);
        if (newHeight < 16) newHeight = 16; // minimum visible height
        dotted.style.height = `${newHeight}px`;
      });
    };

    recompute();

    // recompute on resize (debounced-ish via RAF)
    const onResize = () => {
      requestAnimationFrame(recompute);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [openIndex, modules]);

  const handleDownload = () => {
    const text = modules.map((m, i) => `${i + 1}. ${m.title}\n${m.content}\n\n`).join("");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${lookupKey ?? "curriculum"}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (!course) {
    return (
      <div className="curriculum-section">
        <h2 className="curriculum-title title-30">Course Curriculum</h2>
        <p className="curriculum-subtext text-15">Course not found. Check the route or the provided courseId.</p>
      </div>
    );
  }

  return (
    <div className="curriculum-section-c">
      <div className="common-section">
      <h2 className="common-heading">
        Course <span className="common-highlight">Curriculum</span> Overview for {course.name} Training in Chennai
      </h2>

      <p className="common-description">{course.curriculampara}</p>
      </div>

      <div className="curriculum-container" style={{marginTop:'50px'}}>
        <div className="curriculum-column">
          {modules.slice(0, 5).map((module, index) => (
            <div key={index} className="module-wrapper" style={{ position: "relative" }}>
              <div className="dot-line">
                <div
                  className="outer-dot"
                  ref={(el) => {
                    outerDotRefs.current[index] = el;
                  }}
                >
                  <div className="inner-dot"></div>
                </div>
                {index < 4 && (
                  <div
                    className="dotted-line"
                    ref={(el) => {
                      dottedRefs.current[index] = el;
                    }}
                  ></div>
                )}
              </div>

              <div
                className={`module-box ${openIndex === index ? "active" : ""}`}
                onClick={() => handleToggle(index)}
                ref={(el) => {
                  boxRefs.current[index] = el;
                }}
              >
                <div className="module-header">
                  <span>{module.title}</span>
                  <span className={`arrow ${openIndex === index ? "rotate" : ""}`}>⌵</span>
                </div>
                {openIndex === index && (
                  <div className="module-content">
                    {module.content.split("\n").map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="curriculum-column">
          {modules.slice(5,11).map((module, idx) => {
            const realIndex = idx + 5;
            return (
              <div key={realIndex} className="module-wrapper" style={{ position: "relative" }}>
                <div className="dot-line right-dot">
                  <div
                    className="outer-dot"
                    ref={(el) => {
                      outerDotRefs.current[realIndex] = el;
                    }}
                  >
                    <div className="inner-dot"></div>
                  </div>
                  {idx < 4 && (
                    <div
                      className="dotted-line"
                      ref={(el) => {
                        dottedRefs.current[realIndex] = el;
                      }}
                    ></div>
                  )}
                </div>

                <div
                  className={`module-box ${openIndex === realIndex ? "active" : ""}`}
                  onClick={() => handleToggle(realIndex)}
                  ref={(el) => {
                    boxRefs.current[realIndex] = el;
                  }}
                >
                  <div className="module-header">
                    <span>{module.title}</span>
                    <span className={`arrow ${openIndex === realIndex ? "rotate" : ""}`}>⌵</span>
                  </div>
                  {openIndex === realIndex && (
                    <div className="module-content">

                      {module.content.split("\n").map((line, i) => (
                        console.log('count',i),
                       console.log(line),
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* <button className="download-btn" onClick={handleDownload}>
        <FiDownload className="download-icon" />
        Download Curriculum
      </button> */}
    </div>
  );
};

export default CourseCurriculum;
