
      <div className="team-header">
        <h2>
          Meet Our <span className="highlight-team">Team</span>
        </h2>
        <p className="team-sub">

          At Code99 IT Academy – the Best Software Training Institute in Chennai, our team is the heart of everything we do. Each expert brings years of industry experience, hands-on training expertise, and a passion for nurturing future IT professionals. Together, we ensure every student gains practical skills, career guidance, and real-world knowledge to succeed in the technology sector

        </p>
      </div>



import React, { useState, useEffect } from "react";
import "./Team.css";
import teamData from "./teamdata";
import "../../common_css/Common.css"

const tabs = [
  "Our Entire Team",
  "HR",
  "Trainers",
  "Sales",
  "Digital Marketing",
  "UI/UX Designers",
  "Editing",
  "Developers",
];

export default function Team() {
  const [activeTab, setActiveTab] = useState("Our Entire Team");
  const [filteredData, setFilteredData] = useState(teamData);
  const [animate, setAnimate] = useState(false);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    setAnimate(true);

    const timer = setTimeout(() => {
      const data =
        activeTab === "Our Entire Team"
          ? teamData
          : teamData.filter((m) => m.team === activeTab);

      setFilteredData(data);
      setAnimate(false);
      setShowMore(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [activeTab]);

  // Mobile logic
  const visibleMembers =
    window.innerWidth <= 575.98 && !showMore
      ? filteredData.slice(0, 4)
      : filteredData;

  return (
    <section className="team-section-team ">

      <div className="team-header-team common-section">
        <h2 className="common-heading">
         Meet Our Team – <span className="common-highlight">Code99 IT Academy</span>
        </h2>
        <p className="team-sub-team common-description">
          At Code99 IT Academy – the Best Software Training Institute in Chennai, our team is the heart of everything we do. Each expert brings years of industry experience, hands-on training expertise, and a passion for nurturing future IT professionals. Together, we ensure every student gains practical skills, career guidance, and real-world knowledge to succeed in the technology sector
        </p>
      </div>      

      {/* Tabs */}
      <div className="team-tabs-team">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "tab-active-team" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className={`team-grid-team ${animate ? "fade-slide-team" : ""}`}>
        {visibleMembers.map((member) => (
          <div className="team-card-team" key={member.id}>
            <div className="team-card-logo-team"></div>

            <img
              src={member.image}
              alt={member.name}
              className="team-photo-team"
            />

            <h3 className="team-name-team">{member.name}</h3>
            <p className="team-role-team">{member.role}</p>
          </div>
        ))}
      </div>

      {/* View More Button (ONLY mobile) */}
      {window.innerWidth <= 575.98 && filteredData.length > 4 && (
        <button className="view-more-btn-team" onClick={() => setShowMore(!showMore)}>
          {showMore ? "View Less" : "View More"}
        </button>
      )}
    </section>
  );
}
