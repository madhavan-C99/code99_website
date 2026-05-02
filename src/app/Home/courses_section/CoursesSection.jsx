import { Link } from 'react-router-dom'; 
import './CoursesSection.css';
import "../../common_css/Common.css"
import headerBg from '../../../assets/CoursesSectionImages/CoursesImages_bg.png';
import pythonIcon from '../../../assets/CoursesSectionImages/CoursesImages_python.png';
import webdevIcon from '../../../assets/CoursesSectionImages/CoursesImages_webdev.png';
import javaIcon from '../../../assets/CoursesSectionImages/CoursesImages_java.png';
import dmIcon from '../../../assets/CoursesSectionImages/CoursesImages_dm.png';
import uiuxIcon from '../../../assets/CoursesSectionImages/CoursesImages_uiux.png';
import Business from '../../../assets/CoursesSectionImages/CoursesImages_business.png'


const courses = [
  {
    id: '01',
    title: 'Full Stack Web development',

    slug: "full-stack-web-development-training-institute-in-chennai",
    subtitle: 'Web Development',
    price: '₹2,500 / per month',
    badge: "People's Choice",
    icon: webdevIcon,
    headerBg,
    more:"Know More",

  },
  {
    id: '02',
    title: 'Full Stack Python',
    slug: "python-training-institute-in-chennai",
    subtitle: 'Python',
    price: '₹2,500 / per month',
    badge: "People's Choice",
    icon: pythonIcon,
    headerBg,
    more:"Know More",
  },
  {
    id: '03',
    title: 'Full Stack Java',
    slug: "java-training-institute-in-chennai",
    subtitle: 'Java',
    price: '₹2,500 / per month',
    badge: "People's Choice",
    icon: javaIcon,
    headerBg,
    more:"Know More",
  },
  {
    id: '04',
    title: 'Digital Marketing',
    slug: "digital-marketing-training-institute-in-chennai",
    subtitle: 'Digital Marketing',
    price: '₹2,500 / per month',
    badge: "People's Choice",
    icon: dmIcon,
    headerBg,
    more:"Know More",
  },
  {
    id: '05',
    title: 'UI/UX Designing',
    slug: "ui-ux-design-training-institute-in-chennai",
    subtitle: 'UI/UX Designer',
    price:'₹2,500 / per month',
    badge: "People's Choice",
    icon: uiuxIcon,
    headerBg,
    more:"Know More",
  },
  {
    id: '06',
    title: 'Data Analyst',
    more:"Know More",
    slug:"Data-analytics-training-institute-in-chennai",
    subtitle: 'Data Analyst',
    price: '₹2,500 / per month',
    badge: "People's Choice",
    icon: Business,
    headerBg,
  },
];

export default function CoursesSection() {
  return (
    <section className="cs-section">
      
        <div className='common-section'>        
          <h2 className="common-heading"><span className="common-highlight">Courses</span> We Offer</h2>
        <p className="common-description">At Code99 IT Academy, the courses we offer are designed to build real, job-ready IT skills through 100% practical offline training. Students can choose Full Stack Development, Java, Python, Digital Marketing with AI, or UI/UX Design. Each program includes projects, mock interviews, and career guidance to help learners grow with confidence and achieve stronger career outcomes.</p>
        </div>

        <div className="cs-container">
        <div className="cs-row" style={{marginTop:'40px'}}>
          {courses.map((c) => (
            <article key={c.id} className="cs-card">
              <div
                className="cs-header"
                style={{ backgroundImage: `url(${c.headerBg})` }}
              >
                {c.icon && <img src={c.icon} alt="icon" className="cs-icon" />}
                <h3 className="cs-card-title">{c.title}</h3>
              </div>

              <div className="cs-card-body">
                <div className="cs-badge">{c.badge}</div>
                <div className="cs-course-name">{c.title}</div>
                <div className="cs-course-subtitle">{c.subtitle}</div>
                <div className="cs-price">{c.price} 
                  {/* <span className="cs-per-month">/ month</span> */}
                 </div>

                <Link className="cs-join-btn"
                  to={`/course/${c.slug ?? c.id}`}
                  onClick={() => { handleClickCourse(); }}
                >
                  {c.more}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}