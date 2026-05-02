import { useEffect, useRef, useState } from "react";
import "./PlacedStudentsCarousel.css";
import { placedStudentsLogos } from "./placedStudentsLogos.jsx";

import "../common_css/Common.css"

export default function PlacedStudentsCarousel() {
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);

  const [topDistance, setTopDistance] = useState(0);
  const [bottomDistance, setBottomDistance] = useState(0);

  useEffect(() => {
    setupTrack(topTrackRef, setTopDistance);
    setupTrack(bottomTrackRef, setBottomDistance);
  }, []);

  function setupTrack(ref, setDistance) {
    const imgs = ref.current.querySelectorAll("img");
    let loaded = 0;

    const done = () => {
      loaded++;
      if (loaded === imgs.length / 2) {
        const width = ref.current.scrollWidth / 2;
        setDistance(width);
      }
    };

    imgs.forEach(img => {
      if (img.complete) done();
      else img.addEventListener("load", done);
    });
  }

  return (
    <section className=" psl-section common-section">
      <h2 className="common-heading">
        Our <span className="common-highlight">Placed Students</span> Companies
      </h2>

      {/* TOP ROW — LEFT → RIGHT */}
      <div className="psl-carousel">
        <div
          className="psl-track psl-right"
          ref={topTrackRef}
          style={{
            animation: topDistance
              ? `psl-scroll-right ${topDistance / 60}s linear infinite`
              : "none",
            "--psl-distance": `-${topDistance}px`,
          }}
        >
          {[...placedStudentsLogos, ...placedStudentsLogos].map((logo, i) => (
            <div className="psl-item" key={`top-${i}`}>
              <img src={logo.img} alt={logo.alt} />
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM ROW — RIGHT → LEFT */}
      <div className="psl-carousel">
        <div
          className="psl-track psl-left"
          ref={bottomTrackRef}
          style={{
            animation: bottomDistance
              ? `psl-scroll-left ${bottomDistance / 60}s linear infinite`
              : "none",
            "--psl-distance": `-${bottomDistance}px`,
          }}
        >
          {[...placedStudentsLogos, ...placedStudentsLogos].map((logo, i) => (
            <div className="psl-item" key={`bottom-${i}`}>
              <img src={logo.img} alt={logo.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
