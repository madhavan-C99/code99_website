import Placement from "../placement/placement";
import "../Home/home.css";
import "../common_css/Common.css"
import { useState, useEffect } from "react";
import "../comparison/Comparison.css"

// images
// import Google from "../../assets/image/Google.png";
// import Justdial from "../../assets/image/justdial.png";
// import Facebook from "../../assets/image/Vector.png";
// import Sulekha from "../../assets/image/Sulekha-logo.png";
// import Trustpilot from "../../assets/image/trust-pilot.png";
// import Homehero from '../../assets/image/homehero.png';

//Placement images
import Tcs from '../../assets/placement_images/company/tcs.png';
import Aditya from '../../assets/placement_images/company/aditya.png';
import Adzo from '../../assets/placement_images/company/adzo.png';
import Aspire from '../../assets/placement_images/company/aspire.png';
import Atom from '../../assets/placement_images/company/atom.png';
import Atriowings from '../../assets/placement_images/company/atriowing.png';
import Bigthinkcode from '../../assets/placement_images/company/bigthinkcode.png';
import Bluecroc from '../../assets/placement_images/company/blue-croc.png';
import Botspot from '../../assets/placement_images/company/botspot.png';
import Calsoft from '../../assets/placement_images/company/calsoft.png';
import Capai from '../../assets/placement_images/company/cap-ai.png';
import Cloverbridge from '../../assets/placement_images/company/cloverbridge-technology.png';
// import Code99 from '../../assets/placement_images/company/code99.png';
import Cognitivemobile from '../../assets/placement_images/company/cognitivemobile.png'
import Cwp from '../../assets/placement_images/company/cwp.png';
import Dhl from '../../assets/placement_images/company/dhl.png';
import Digidaily from '../../assets/placement_images/company/digidaily.png';
import Genxthofo from '../../assets/placement_images/company/hcl.png';
import Ideas2it from '../../assets/placement_images/company/ideas-2it.png';
import Itkrish from '../../assets/placement_images/company/itkrish.png';
import Izeoninnovative from '../../assets/placement_images/company/izeon-innovative.png';
import Levantare from '../../assets/placement_images/company/levantare.png';
import Lookindigital from '../../assets/placement_images/company/lookin-digital.png';
import Loudsyhapse from '../../assets/placement_images/company/loudsyhapse.png';
import Maynee from '../../assets/placement_images/company/maynee.png';
import Mfm from '../../assets/placement_images/company/mfm.png';
import Minar from '../../assets/placement_images/company/minar.png';
import Neuranx from '../../assets/placement_images/company/neuranx.png';
import nutmeg from '../../assets/placement_images/company/nutmeg.png';
import Pomegranates from '../../assets/placement_images/company/pomegranates.png';
import Puthiyathalamuari from '../../assets/placement_images/company/puthiya-thalamuari.png';
import raven from '../../assets/placement_images/company/raven.png';
import Shortfundly from '../../assets/placement_images/company/shortfundly.png';
import St from '../../assets/placement_images/company/st.png';
import Staar from '../../assets/placement_images/company/staar.png';
// import Straive from '../../assets/placement_images/company/straive.png';
// import Techvaseegrah from '../../assets/placement_images/company/tech-vaseegrah.png';
// import Thaagamfoundation from '../../assets/placement_images/company/thaagam-foundation.png'
// import Vcodez from '../../assets/placement_images/company/vcodez.png';
// import Zidio from '../../assets/placement_images/company/zidio.png';
// import Img60 from '../../assets/placement_images/company/60.png'

//Cta  images
import Ctastudents from '../../assets/image/Ctastudents.jpg';
import Homectaimg from '../../assets/image/Homecta.png';

//icons 
import Heroicon1 from '../../assets/image/4261.png'
import Heroicon2 from '../../assets/image/4251.png'
import Heroicon3 from '../../assets/image/4271.png'
import Heroicon4 from '../../assets/image/4241.png'

//
import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet";
//data
import { placementdata } from "../placement/placementdata";
// import reviewsdata from "../Reviews/reviewsdata";
//Components
import Reviews from "../Reviews/reviews";
import CoursesSection from "./courses_section/CoursesSection";
import Projects from'../Projects/Project';
import Certification from "../certification/Certification";
import StudentsPrefer from "../whychooseus/StudentsPrefer";
import Faq from "../faq/Faq";
import Hero from "../homehero/hero";
import Comparison from "../comparison/Comparison";
import PlacedStudentsCarousel from "../placed_students_carousel/PlacedStudentsCarousel";

const studentStats = [
  { id: 1, icon: Heroicon1, number: "1000+", label: "Students Trained " },
  { id: 2, icon: Heroicon2, number: "90%", label: "Interview Success Rate" },
  { id: 3, icon: Heroicon3, number: "₹3.5L", label: "Average Salary Range of Placed Students" },
  { id: 4, icon: Heroicon4, number: "200+", label: "Hours of Practical Training" },
]; 



export default function Home() {
    // Placement data fetch
const [place, setPlace] = useState([]);
useEffect(() => {
setPlace(placementdata);
}, []);
// placement logo
const partners = [
    { id: 1, name: "Tcs", logo: Tcs },
    { id: 2, name: "TCS", logo: Aditya },
    { id: 3, name: "Zoho", logo: Adzo },
    { id: 4, name: "Flipkart", logo: Aspire },
    { id: 5, name: "Shopee", logo: Atom },
    { id: 6, name: "Myntra", logo: Atriowings },
    { id: 7, name: "Accenture", logo: Bigthinkcode},
    { id: 8,  logo:   Bluecroc },
    { id: 9,  logo:  Botspot },
    { id: 10,  logo:  Calsoft  },
    { id: 11,  logo:  Capai },
    { id: 12,  logo:   Cloverbridge},
    { id: 13,  logo:   Cognitivemobile},
    { id: 14,  logo:   Cwp},
    { id: 15,  logo:   Dhl},
    { id: 16,  logo:  Digidaily },
    { id: 17,  logo:   Genxthofo},
    { id: 18, logo:   Ideas2it},
    { id: 19, logo:   Itkrish},
    { id: 20,  logo:   Izeoninnovative},
    { id: 21,  logo:  Levantare },
    { id: 22,  logo:   Lookindigital},
    { id: 23,  logo:   Loudsyhapse},
    { id: 24,  logo:  Maynee },
    { id: 25,  logo:   Mfm},
    { id: 26,  logo:  Minar },
    { id: 27,  logo:   Neuranx},
    { id: 28,  logo:  nutmeg },
    { id: 29,  logo:   Pomegranates},
    { id: 30,  logo:   Puthiyathalamuari},
    { id: 31,  logo:  raven },
    { id: 32,  logo: Shortfundly  },
    { id: 33,  logo:  St },
    { id: 34,  logo:  Staar  },
  ];
const marqueeList = [...partners, ...partners];
  return (
    <>
    <HelmetProvider>
           {/* Meta Title and description */}
          <Helmet>
            <title>Code99 IT Academy - Best Software Training Institute in Chennai</title>
            <meta
              name="description"
              content={ "Code99 IT Academy is the best software training institute in Chennai because of its practical learning, affordable fees, and strong placement support for students.."}
              
            />
            <meta
              name="keywords"
              content="Software Training Chennai, IT Courses Chennai, Full Stack Training Chennai, Digital Marketing Course Chennai, UI UX Training Chennai"
            />
          </Helmet>
        {/* ------------------------- */}
        </HelmetProvider>

        <Hero/>

        <Placement/>

        <Comparison/>

        <Reviews/>

        <CoursesSection/>

        <Projects/>
              
    <section className="home-cta-outer" aria-hidden={false}>
      <section
        className="home-cta"
        style={{ backgroundImage: `url(${Ctastudents})` }} // minimal inline only for dynamic import
        role="region"
        aria-label="Start your IT career with Code99 IT Academy"
      >
        <div className="home-cta-inner">
          <h3 className="cta-eyebrow" style={{fontSize:'25px'}}>Your IT Career Starts Here — Learn Offline <br /> and Get Hired with Code99 IT Academy!</h3>
          {/*   */}

          <p className="cta-copy text-15">
            Start your IT career at Code99 IT Academy, Chennai’s trusted offline
            training institute. Learn practical skills, work on real projects,
            and get placement support to secure top IT jobs in Chennai.
          </p>

          {/* If this button navigates to another page, replace <button> with <Link> or <a href="..."> */}
          <a className="cta-btn" aria-label="Enroll at Code99 IT Academy"
           onClick={() => {
        window.open(
          "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
          "_blank"
        );
      }}>Enroll Now
          </a>
        </div>
      </section>
    </section>

        <PlacedStudentsCarousel/>

        <StudentsPrefer/>

        <Certification/>

        {/* <Blog/> */}
        {/* ---------- */}
       {/* <section
  style={{
    width: "100%",
    display: "flex",
    justifyContent: "center",
    margin: "60px 0",
  }}
>
  <section
    className="cta-students"
    style={{
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "300px",
      width: "100%",
      maxWidth: "1200px",
      padding: "60px 0px 40px 107px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: "8px",
      marginTop:"50px",
    }}
  >
    <p
      style={{
        color: "rgba(74, 11, 0, 1)",
        fontSize: "20px",
        fontWeight: 600,
        margin: 0,
      }}
    >
      Kick-Start Your Future in the World of Technology
    </p>

    <p style={{ color: "black", textAlign: "left",width:"40%"}}>
      

      Kick-start your IT career with the best software training institute in Chennai. Get hands-on training, industry-focused curriculum, expert mentors, and real-time project experience designed to help you land top tech jobs with confidence.+</p>

    <button
      style={{
        color: "white",
        backgroundColor: "rgba(74, 11, 0, 1)",
        borderRadius: "30px",
        padding: "10px 40px",
        width: "max-content",
        marginTop: "10px",
      }}
    >
      Enroll Now
    </button>
  </section>
  <div>
    <img src={Homectaimg} className="homectaimg"/>
    {console.log()}
  </div>
</section> */}



<section className="last-cta-outer" aria-labelledby="last-cta-heading">
      <div className="last-cta">
        <div className="cta-content">

          <h3 id="last-cta-heading" className="cta-heading title-30">
            Kick-Start Your Future in the World of Technology
          </h3>

          <p className="cta-copy text-15">
            Kick-start your IT career with the best software training institute in Chennai. Get hands-on training, industry-focused curriculum, expert mentors, and real-time project experience designed to help you land top tech jobs with confidence.
          </p>

          <a className="cta-action" aria-label="Enroll now at Code99 IT Academy"
           onClick={() => {
        window.open(
          "https://wa.me/6374510754?text=I'm interested, I want to join the course.",
          "_blank"
        );
      }}> Enroll Now 
          <span className="cta-arrow" aria-hidden>→</span>
          </a>
        </div>

        {/* Phone mockup on the right — using your uploaded file path */}
        <div className="cta-phone" aria-hidden="true">
          <img
            src={Homectaimg}
            alt="Course preview on phone"
            className="cta-phone-img"
            loading="lazy"
          />
        </div>
      </div>
    </section>

        <Faq/>
    </>
  );
}
