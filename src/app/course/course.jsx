
// ---------------------------------

// hiring partners
import PlacedStudentsCarousel from "../placed_students_carousel/PlacedStudentsCarousel";
import React, { useEffect } from "react";
import "./course.css";
import "../common_css/Common.css";
import Placement from "../placement/placement";
import Reviews from "../Reviews/reviews";
import Coursedata from "./coursedata";



import CompanyExpects from './company_expects/CompanyExpects';
import CareerPaths from './career_paths/CareerPaths';
import CourseCurriculum from './course_curriculum/CourseCurriculum';
import Certification from '../certification/Certification';
import LastCta from './last_cta/LastCta';
import StudentsPrefer from "../whychooseus/StudentsPrefer";

//meta data
import { Helmet,HelmetProvider } from "@dr.pogodin/react-helmet";

import Faq from '../faq/Faq';

import Project_1 from'../../assets/image/Project_1.jpg';
import Project_2 from '../../assets/image/Project_2.jpg';
// import Google from '../../assets/image/Google.png';
// import Justdial from '../../assets/image/justdial.png'
// import Facebook from '../../assets/image/Vector.png';
// import Sulekha from '../../assets/image/Sulekha-logo.png';
// import Trustpilot from '../../assets/image/trust-pilot.png'; 
import { 
  FaUsers, 
  FaIdCard, 
  FaChalkboardTeacher, 
  FaCalendarAlt, 
  FaDollarSign, 
  FaAward, 
  FaBookOpen, 
  FaComments, 
  FaCertificate,
  FaEnvelope,
  FaStar,FaUserGraduate, FaBriefcase, FaBuilding
} from "react-icons/fa";
import { useParams } from "react-router-dom";

//meta data

// projects 
import Projects from'../Projects/Project'
import Comparison from "../comparison/Comparison";
import Hero from "../homehero/hero";
export default function Course() {
  const { id } = useParams();
const course = Coursedata.find(item => item.slug === id);


useEffect(() => {
// helpful debug info
console.log("Current Course ID:", Coursedata);
}, [id]);


if (!course) return <h2>Course not found</h2>;
      const studentStats = [
  { id: 1, number: "500+", label: "Students Trained", icon: <FaUserGraduate /> },
  { id: 2, number: "100+", label: "Placed in MNCs", icon: <FaBriefcase /> },
  { id: 3, number: "50+", label: "Courses Offered", icon: <FaAward /> },
  { id: 4, number: "30+", label: "Hiring Partners", icon: <FaBuilding /> },
];
  const projectData = [
  {
    id: 1,
    name: "Student Project Review",
    title: "Project Title",
    tech: "Python",
    img: Project_1, // replace with your actual image
  },
  {
    id: 2,
    name: "Student Project Review",
    title: "Project Title",
    tech: "Python",
    img: Project_2,
  },
  {
    id: 3,
    name: "Student Project Review",
    title: "Project Title",
    tech: "Python",
    img: Project_1,
  },
  {
    id: 4,
    name: "Student Project Review",
    title: "Project Title",
    tech: "Python",
    img: Project_2,
  },
];
// -------icons
const features = [
  {
    icon: <FaUsers />,
    title: "100% Placement Support",
    description: "Practice projects to apply every concept in real-world cases.",
  },
  {
    icon: <FaIdCard />,
    title: "ID Card Provided",
    description: "Get official student ID for campus access and events.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Live Teaching",
    description: "Learn directly from trainers with hands-on practical sessions.",
  },
  {
    icon: <FaCalendarAlt />,
    title: "Attendance Monitoring",
    description: "Track your class presence and maintain consistent learning.",
  },
  {
    icon: <FaDollarSign />,
    title: "Affordable Price",
    description: "Best-in-class training at student-friendly pricing.",
  },
  {
    icon: <FaAward />,
    title: "Industrial Experts",
    description: "Learn from professionals currently working in the IT industry.",
  },
  {
    icon: <FaBookOpen />,
    title: "100% Practical Sessions",
    description: "Build projects and learn by doing for better retention.",
  },
  {
    icon: <FaComments />,
    title: "Mock Interviews & Portfolio Building",
    description: "Prepare with mock sessions and get portfolio-ready.",
  },
  {
    icon: <FaCertificate />,
    title: "Certification",
    description: "Earn a certificate to validate your technical expertise.",
  },
];



  return (
    <>
    <HelmetProvider>
  <Helmet>
    {/* Meta Title */}
    <title>{course?.metatitle || "Best Software Training in Chennai"}</title>

    {/* Meta Description */}
    <meta
      name="description"
      content={
        course?.metadescription ||
        "Best software training in Chennai with full-stack, Java, Python, UI/UX courses."
      }
    />

    {/* Meta Keywords */}
    <meta
      name="keywords"
      content={
        course?.metakeyword ||
        "software training institute in Chennai, coding courses, Code99 IT Academy, full stack course"
      }
    />
  </Helmet>
</HelmetProvider>
{console.log("coursedata"+Coursedata)}
<Hero/>
<Placement/>
<Projects/>
<Reviews/>
<PlacedStudentsCarousel/>
<StudentsPrefer/>
<Comparison/>
<CompanyExpects/>
<CareerPaths/>
<CourseCurriculum/>
<Certification/>
<LastCta/>
{/* <Blog/> */}
<Faq/>
</>
    
  );
}
