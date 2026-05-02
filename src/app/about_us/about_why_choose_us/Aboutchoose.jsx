import '../../../app/whychooseus/StudentsPrefer.css';
import "../../common_css/Common.css";
import Icon1 from '../../../assets/image/icon-1.svg';
import Icon2 from '../../../assets/image/icon-2.svg';
import Icon3 from '../../../assets/image/icon-3.svg';
import Icon4 from '../../../assets/image/icon-4.svg';
import Icon5 from '../../../assets/image/icon-5.svg';
import Icon6 from '../../../assets/image/icon-6.svg';
import Icon7 from '../../../assets/image/icon-7.svg';
import Icon8 from '../../../assets/image/icon-8.svg';
import Icon9 from '../../../assets/image/icon-9.svg';18356972

export default function Aboutchoose() {
    const WhyChooseUsData = [
  {
    Icon:Icon1,
    title: "100% Practical Training",
    description:
      "Learn through real hands-on practice that builds confidence and strong job-ready IT skills."
  },
  {
    Icon:Icon8,
    title: "100% Placement Support",
    description:
      "Receive placement guidance, interview help, and job connections to accelerate your IT career."
  },
  {
    Icon:Icon3,
    title: "Offline Classes Only (No Online)",
    description:
      "Study in real classrooms with direct trainer support for better focus and clarity."
  },
  {
    Icon:Icon5,
    title: "Affordable Monthly Fee",
    description:
      "Get quality IT training in Chennai with a simple and affordable ₹2,500 monthly fee."
  },
  {
    Icon:Icon6,
    title: "Expert Trainers",
    description:
      "Learn from skilled, friendly trainers who explain concepts clearly and support every student personally."
  },
  {
    Icon:Icon9,
    title: "Course Completion Certification",
    description:
      "Earn a recognized Code99 certification that boosts resume visibility and employer trust instantly."
  },
  {
    Icon:Icon7,
    title: "Mock Interview & Portfolio Building",
    description:
      "Practise interviews and build a strong portfolio that impresses Chennai IT recruiters quickly."
  },
  {
    Icon:Icon2,
    title: "Institute ID Card",
    description:
      "Receive an official Code99 student ID card for trust, identity, and smooth access."
  },
  {
    Icon:Icon4,
    title: "Biometric Attendance System",
    description:
      "Build discipline with biometric attendance that improves consistency and professional learning habits."
  }
];

  return (
    <>
    <div style={{marginTop:"4%" }} className="common-section">
        <h2 className=' common-heading'>
            <span className='common-highlight'>Why Choose Us</span> - Code99 It Academy
        </h2>


<div className="features-grid-sp">
        {WhyChooseUsData.map((t, index) => (
          <article className="project-card hover-card" key={index}>
            <div className="corner-pref left-corner-pref" aria-hidden="true" />

            <div className="feature-card-sp">
              {t.Icon ? (
                <img src={t. Icon}  className="feature-icon-sp hover-lite-sp" />
              ) : (
                <div className="feature-icon-placeholder" />
              )}

              <h3 className="feature-title-sp hover-lite-sp">{t.title}</h3>
              <p className="feature-description hover-lite-sp">{t.description}</p>
            </div>

            <div className="corner-pref right-corner-pref" aria-hidden="true"/>
          </article>
        ))}
      </div>
      </div>
    </>

    
  );
}
