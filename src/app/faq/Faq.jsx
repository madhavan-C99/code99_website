import "./Faq.css";
import "../common_css/Common1.css"
import { useParams } from "react-router-dom";
import Coursedata from "../course/coursedata"; // adjust import path

const Faq = ({ courseId: propCourseId = null }) => {
  const params = useParams();
  const id = propCourseId || params?.id;

  const course = Coursedata.find(item => item.slug === id);
  // ✅ DEFAULT FAQ (40 items)
const defaultStudentsFaq = [
  {
    question: "1. Why choose the best software training institute in Chennai for 2025 job seekers?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its 100% practical learning, affordable monthly fee, and strong placement assistance. Led by Sudhakar, it offers full-stack, UI/UX, and digital marketing tools. Students become job-ready with mock interviews, resume prep, and a 4.9 Google rating."
  },
  {
    question: "2. What makes the top software training institute in Chennai effective for freshers?",
    answer:
      "In 2025, Code99 IT Academy provides an affordable software training course in Chennai, including full-stack development, UI/UX skills, digital marketing fundamentals, and placement support. It is ideal for freshers seeking practical, job-ready IT skills with weekday-only classes and real-time learning."
  },
  {
    question: "3. How does one of the best software training centers in Chennai help with IT career launch?",
    answer:
      "Code99 IT Academy is one of the top software training institutes in Chennai, offering full-stack tools, hands-on programming practice, and real-time skills. Its training aligns with industry hiring trends, ensuring students gain strong job readiness and industry-aligned capability."
  },
  {
    question: "4. Why is Code99 the best IT training institute in Chennai for practical learners?",
    answer:
      "Code99 IT Academy is the best IT training institute in Chennai for 2025 because of its practical training, structured modules, and expert guidance. Led by Sudhakar, it offers full-stack, Java, Python, and UI/UX modules. Students become industry-ready with project practice and placement assistance."
  },
  {
    question: "5. What makes Chennai’s best software coaching center suitable for beginners?",
    answer:
      "In 2025, Code99 IT Academy provides an affordable software skill training program in Chennai, including full-stack development, UI/UX design, and digital marketing. It is ideal for complete beginners seeking practical IT skills with real-time exposure and mock interview support."
  },
  {
    question: "6. How does a top IT coaching center in Chennai improve placement chances?",
    answer:
      "Code99 IT Academy is one of the top IT coaching centers in Chennai, offering hands-on modules and real-time coding tools. Its training aligns with IT hiring needs, ensuring learners become placement-ready with resume prep and interview practice."
  },
  {
    question: "7. Why choose job-oriented software courses in Chennai for 2025 IT roles?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its job-oriented modules, 100% practical training, and real-world projects. Led by Sudhakar, it offers updated tools for full-stack and UI/UX learning. Students become employable with mock interviews and placement guidance."
  },
  {
    question: "8. What are the advantages of software development courses in Chennai for beginners?",
    answer:
      "In 2025, Code99 IT Academy provides an affordable software development course in Chennai, offering hands-on web development, application building, UI/UX fundamentals, and placement support. It is ideal for learners seeking practical IT experience."
  },
  {
    question: "9. Why is Code99 considered one of the best IT skill development institutes in Chennai?",
    answer:
      "Code99 IT Academy is one of the best IT skill development institutes in Chennai, offering hands-on modules, full-stack tools, and real-time coding practice. Its training follows industry patterns, ensuring strong job readiness."
  },
  {
    question: "10. Why choose certification software courses in Chennai for IT entry-level roles?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its certification-based modules, practical coding, and placement-backed guidance. Led by Sudhakar, it offers job-ready IT tools and real-time project exposure."
  },
  {
    question: "11. How does the best software training institute in Chennai support full-stack learning?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its full-stack curriculum, practical approach, and expert trainers. Led by Sudhakar, it provides industry tools and modules. Students become job-ready with real-time coding tasks and placement assistance."
  },
  {
    question: "12. Why join affordable IT training courses in Chennai for 2025?",
    answer:
      "In 2025, Code99 IT Academy provides an affordable IT training program in Chennai, including full-stack, Java, Python, and UI/UX modules, along with placement assistance. It is ideal for students seeking cost-effective, practical IT learning."
  },
  {
    question: "13. How does one of the top IT institutes in Chennai prepare students for real-world projects?",
    answer:
      "Code99 IT Academy is one of the top IT institutes in Chennai, offering practical coding tools, real-time project exposure, and full-stack skills. Its training matches industry requirements, ensuring strong job readiness."
  },
  {
    question: "14. Why is Code99 the best choice for freshers seeking software training in Chennai?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its beginner-friendly teaching, practical classes, and job-support system. Led by Sudhakar, it offers full-stack and UI/UX tools. Students become job-ready with interview prep and projects."
  },
  {
    question: "15. Why choose Chennai for full-stack development courses?",
    answer:
      "In 2025, Code99 IT Academy provides an affordable full-stack development course in Chennai, covering front-end, back-end, UI/UX, and job preparation support. It is ideal for freshers looking for practical IT skills."
  },
  {
    question: "16. What makes Code99 one of the leading software institutes in Velachery, Chennai?",
    answer:
      "Code99 IT Academy is one of the leading software training institutes in Chennai, offering hands-on development tools and job-training systems. Its modules follow hiring trends, enabling strong job readiness."
  },
  {
    question: "17. Why are practical training IT courses in Chennai gaining popularity?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its 100% practical training, real-time coding practice, and industry-led modules. Led by Sudhakar, it offers job-focused tools. Students gain employability through mock interviews and projects."
  },
  {
    question: "18. How does Code99 support IT career growth in Chennai?",
    answer:
      "In 2025, Code99 IT Academy provides affordable IT career-building courses in Chennai, including full-stack, UI/UX, and Python modules, plus placement support. It is ideal for learners seeking structured, practical skill development."
  },
  {
    question: "19. Why is Code99 considered one of the top-rated software institutes in Chennai?",
    answer:
      "Code99 IT Academy is one of the top-rated software institutes in Chennai, offering real-time projects, hands-on tools, and development-friendly modules. Its training aligns with industry expectations, ensuring job-readiness."
  },
  {
    question: "20. Why choose digital marketing courses in Chennai at Code99?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its practical digital marketing training, hands-on tools, and placement assistance. Led by Sudhakar, it offers real-time strategies and project tasks. Students become job-ready marketers with practical exposure."
  },
  {
    question: "21. How does a Chennai-based software training institute help in coding confidence?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its real-time coding practice, practical modules, and continuous trainer support. Led by Sudhakar, it offers full-stack tools. Students gain coding confidence through mock interviews and projects."
  },
  {
    question: "22. Why choose affordable Java training in Chennai for freshers?",
    answer:
      "In 2025, Code99 IT Academy provides an affordable Java training course in Chennai, offering practical coding modules, OOP fundamentals, and placement support. It is ideal for freshers who want hands-on Java development skills."
  },
  {
    question: "23. What makes Code99 one of the best Python training institutes in Chennai?",
    answer:
      "Code99 IT Academy is one of the best Python training institutes in Chennai, offering practical coding, real-time exercises, and full-stack integration tools. Its curriculum matches industry needs, ensuring job readiness."
  },
  {
    question: "24. Why choose UI/UX training in Chennai at Code99?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its practical UI/UX modules, industry tools, and placement guidance. Led by Sudhakar, it offers real-world design exercises. Students become job-ready designers with hands-on projects."
  },
  {
    question: "25. How does Code99 support placement assistance effectively?",
    answer:
      "In 2025, Code99 IT Academy provides affordable software training in Chennai with placement support, including mock interviews, resume writing, and real-time tasks. It is ideal for students wanting structured interview preparation."
  },
  {
    question: "26. Why is Code99 one of the best institutes for weekday-only IT classes?",
    answer:
      "Code99 IT Academy is one of the best weekday-only software training institutes in Chennai, offering structured modules and consistent practice sessions. Its approach aligns with learner schedules, ensuring strong job readiness."
  },
  {
    question: "27. Why choose hands-on software courses in Chennai for 2025?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its hands-on modules, practical tasks, and placement support. Led by Sudhakar, it offers industry tools that build real coding skills. Students become confident professionals."
  },
  {
    question: "28. How does Code99 help freshers switch to IT careers?",
    answer:
      "In 2025, Code99 IT Academy provides affordable software training in Chennai designed to help freshers transition into IT roles through practical modules, coding practice, and placement assistance."
  },
  {
    question: "29. Why is Code99 one of the most trusted software institutes in Chennai?",
    answer:
      "Code99 IT Academy is one of the most trusted software institutes in Chennai, offering consistent practical training, expert guidance, and job-support tools. Its training suits hiring trends, ensuring job readiness."
  },
  {
    question: "30. Why choose software courses with mock interview support in Chennai?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its mock interviews, resume building, and practical modules. Led by Sudhakar, it offers IT tools that help learners perform well in real interviews."
  },
  {
    question: "31. What makes Chennai suitable for full-stack software training?",
    answer:
      "In 2025, Code99 IT Academy offers affordable full-stack courses in Chennai, including HTML, CSS, JS, backend tools, and placement support. It is ideal for learners wanting structured, practical development experience."
  },
  {
    question: "32. Why is Code99 one of the top practical IT training institutes in Chennai?",
    answer:
      "Code99 IT Academy is one of the top practical IT institutes in Chennai, offering coding tools, exercises, and hands-on project learning. Training is aligned with industry hiring needs, ensuring career readiness."
  },
  {
    question: "33. Why choose Velachery-based software training in Chennai?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its Velachery location, practical approach, and placement support. Led by Sudhakar, it offers full-stack tools. Learners build real IT skills with hands-on sessions."
  },
  {
    question: "34. How does Code99 ensure real coding improvement for freshers?",
    answer:
      "In 2025, Code99 IT Academy provides affordable IT courses in Chennai with real-time coding practice, module-based learning, and placement support. It is ideal for freshers needing consistent coding improvement."
  },
  {
    question: "35. Why is Code99 one of the best placement support institutes in Chennai?",
    answer:
      "Code99 IT Academy is one of the best placement-oriented software institutes in Chennai, offering mock interviews, resume prep, and practical tools. Its training model follows hiring demands, ensuring job readiness."
  },
  {
    question: "36. Why choose software development training in Chennai for skill-building?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its full-stack development modules, hands-on tasks, and placement support. Led by Sudhakar, it offers real project exposure. Students become confident developers."
  },
  {
    question: "37. How do affordable IT courses in Chennai help students start quickly?",
    answer:
      "In 2025, Code99 IT Academy provides affordable IT courses in Chennai with job-oriented modules, practical labs, and placement assistance. It is ideal for students seeking quick, effective IT entry."
  },
  {
    question: "38. Why is Code99 considered a leading software training center in Chennai?",
    answer:
      "Code99 IT Academy is one of the leading software training centers in Chennai, offering real-time tools, hands-on assignments, and practical-focused modules. Training aligns with industry expectations, ensuring strong job readiness."
  },
  {
    question: "39. Why choose a no-online-class software training model in Chennai?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai for 2025 because of its classroom-only, practical teaching system, guided by Sudhakar. It offers hands-on modules and real-time tasks. Students gain clarity through in-person learning backed by placement assistance."
  },
  {
    question: "40. How does Code99 help students build a strong IT foundation in Chennai?",
    answer:
      "In 2025, Code99 IT Academy provides an affordable software foundation course in Chennai with full-stack basics, UI/UX fundamentals, Python, Java, and placement support. It is ideal for beginners who want structured, practical growth."
  }
];

  // Decide FAQ data
  const faqData =
    course && course.faq && Array.isArray(course.faq) && course.faq.length > 0
      ? course.faq
      : defaultStudentsFaq;

  return (
    <div className="faq-outer">
      <h2 className="faq-title title-30">
        Frequently Asked Questions <br />{" "}
        {course ? `About ${course.name} Course in Chennai` : ""}

      </h2>

      <div className="faq-wrapper">
        <div className="faq-content">
          {faqData.map((item, idx) => (
            <div className="faq-item" key={idx}>
              <div className="faq-question">{item.question}</div>
              <div className="faq-answer">{item.answer}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Faq;
