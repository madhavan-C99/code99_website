import { useEffect, useRef, useState } from "react";
import "./placement.css";
import { placementdata } from "./placementdata";

export default function Placement() {
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const imgs = trackRef.current.querySelectorAll("img");
    let loaded = 0;

    const done = () => {
      loaded++;
      if (loaded === imgs.length / 2) {
        const width = trackRef.current.scrollWidth / 2;
        setDistance(width);
      }
    };

    imgs.forEach(img => {
      if (img.complete) done();
      else img.addEventListener("load", done);
    });
  }, []);

  return (
    <section className="pc-section">
      <div className="common-section">
      <h2 className=" common-heading">
        Our Students <span className="common-highlight">Got Placed</span> in Top Companies
      </h2>

      <p className="common-description">
        At Code99 IT Academy, our students consistently get placed in top companies through practical, hands-on learning and structured interview preparation. If you want to build real skills and get hired faster, choosing Code99 IT Academy is the right decision—recognized as the best software training institute in Chennai for delivering proven results and strong career outcomes.
      </p>
      </div>

      <div className="pc-carousel">
        <div
          className="pc-track"
          ref={trackRef}
          style={{
            animation: distance
              ? `pc-scroll ${distance / 140}s linear infinite`
              : "none",
            "--pc-distance": `-${distance}px`,
          }}
        >
          {[...placementdata, ...placementdata].map((s, i) => (
            <Card key={i} data={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ data }) {
  return (
    <div className="pc-card">
      <img className="pc-avatar" src={data.img} alt={data.name} />
      <div className="pc-name">{data.name}</div>
      <img className="pc-company" src={data.company} alt="company" />
      <div className="pc-role">{data.role}</div>
    </div>
  );
}
