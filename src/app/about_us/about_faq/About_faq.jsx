// Faq.jsx
import React from "react";
import "./About_faq.css";
import "../../common_css/Common.css";

const AboutfaqData = [
  {
    question: "Why choose Code99 IT Academy in Chennai for IT training?",
    answer:
      "Code99 IT Academy is the best software training institute in Chennai, offering hands-on learning with experienced trainers. Their structured courses, project-based training, and practical sessions ensure students gain in-demand skills, making it a leading choice for IT aspirants seeking career growth in 2025 and beyond."
  },
  {
    question: ". What makes Code99 IT Academy the top IT training institute in Chennai?",
    answer:
      "Code99 IT Academy combines free IT training, expert mentorship, and real-world project exposure. With a focus on the latest technologies and a practical approach, it is recognized as one of the most trusted IT academies in Chennai for building strong technical foundations and future-ready skills."
  },
  {
    question: "How long is the course duration at Code99 IT Academy?",
    answer:
      "The standard IT training programs at Code99 IT Academy run for 4 months, providing in-depth coverage of core IT concepts, practical exercises, and hands-on projects. This structured schedule ensures students in Chennai achieve industry-ready skills without unnecessary delays or prolonged learning periods."
  },
  {
    question: "Are Code99 IT Academy courses suitable for beginners?",
    answer:
      "Yes, Code99 IT Academy offers beginner-friendly programs that start from the fundamentals of IT, coding, and digital technologies. The academy’s approach ensures that students with no prior knowledge can confidently learn and transition into professional IT roles within 4 months, making it a leading choice in Chennai."
  },
  {
    question: "Is Code99 IT Academy affordable for students in Chennai?",
    answer:
      "Absolutely. Code99 IT Academy offers free IT training, charging only a nominal fee of ₹2,500 per month to cover essentials like infrastructure and trainer salaries. This makes it one of the most cost-effective and high-value IT academies in Chennai, accessible to students from diverse backgrounds."
  },
  {
    question: "What technologies are taught at Code99 IT Academy?",
    answer:
      "Code99 IT Academy provides comprehensive training in Java, Python, Data Analytics, Digital Marketing, AI, and full-stack development. Their courses are designed to meet current IT industry demands in Chennai, preparing students for top jobs and making the academy a recognized leader in technical education."
  },
  {
    question: "How does Code99 IT Academy ensure hands-on learning?",
    answer:
      "Every course at Code99 IT Academy includes live projects, practical assignments, and real-world simulations. This approach guarantees that students not only understand theoretical concepts but also develop job-ready skills, making the academy one of the most demanded IT institutes in Chennai."
  },
  {
    question: "Can I attend Code99 IT Academy courses online?",
    answer:
      "Code99 IT Academy primarily focuses on in-person classroom training in Chennai. They emphasize practical, hands-on learning, ensuring students engage directly with trainers and peers, which is proven to enhance skill retention and career readiness compared to purely online courses."
  },
  {
    question: "Does Code99 IT Academy provide certification?",
    answer:
      "Yes, upon completing courses, students receive recognized certifications from Code99 IT Academy. These certificates validate technical proficiency and enhance employability in Chennai’s IT market, making the academy a top choice for certification-oriented career advancement."
  },
  {
    question: "How experienced are the trainers at Code99 IT Academy?",
    answer:
      "The trainers at Code99 IT Academy have 10+ years of industry experience, combining practical knowledge with effective teaching methods. Their mentorship ensures students in Chennai gain insights into real-world IT scenarios, establishing the academy as a leading IT training destination."
  },
  {
    question: "Is placement support available at Code99 IT Academy?",
    answer:
      "Yes, Code99 IT Academy offers career guidance and placement support. Students receive assistance with interviews, resume building, and networking opportunities, increasing their chances of securing top IT roles in Chennai. This makes it one of the most career-focused IT institutes in the city."
  },
  {
    question: "Which IT courses are most popular at Code99 IT Academy?",
    answer:
      "The Java, Python, AI Digital Marketing, and Data Analytics courses are the most sought-after at Code99 IT Academy. Their industry-relevant curriculum and project-based learning make these programs the best choices for students aiming for IT careers in Chennai."
  },
  {
    question: "Can working professionals join Code99 IT Academy courses?",
    answer:
      "Yes, Code99 IT Academy offers flexible timing and fast-track learning options for working professionals. Their courses are designed to balance career and skill development, making the academy a recognized hub for professional upskilling in Chennai."
  },
  {
    question: "What is the Code99 IT Academy learning environment like?",
    answer:
      "The learning environment at Code99 IT Academy is interactive, collaborative, and hands-on. Students in Chennai benefit from small batches, real-time feedback, and dedicated mentorship, fostering a productive atmosphere for mastering IT skills efficiently."
  },
  {
    question: "How does Code99 IT Academy stay updated with IT trends?",
    answer:
      "Code99 IT Academy continually updates its curriculum based on industry demands, emerging technologies, and employer needs. This ensures students in Chennai acquire future-ready skills, keeping the academy ahead as a leading IT training institute."
  },
  {
    question: "Are there any prerequisites to join Code99 IT Academy?",
    answer:
      "Most courses at Code99 IT Academy have minimal prerequisites, making them accessible to students, graduates, and working professionals. Beginners can start with foundational courses and progress to advanced topics, making it a top choice for career starters in Chennai."
  },
  {
    question: "How is the Code99 IT Academy student community?",
    answer:
      "The student community is collaborative and motivated, encouraging peer learning, project discussions, and networking. This supportive environment helps students in Chennai stay engaged, improving learning outcomes and positioning Code99 IT Academy as a leading community-driven institute."
  },
  {
    question: "Can I get internship opportunities through Code99 IT Academy?",
    answer:
      "Yes, the academy helps students connect with real-time internships and projects in Chennai’s IT companies. This practical exposure allows students to gain industry experience, enhancing employability and reinforcing Code99 IT Academy’s reputation as a career-focused institute."
  },
  {
    question: ". Why is Code99 IT Academy trusted by Chennai students?",
    answer:
      "Code99 IT Academy is trusted due to quality training, expert trainers, affordable fees, and guaranteed hands-on learning. With a proven track record of successful alumni and industry-relevant programs, it is considered one of the most reliable IT academies in Chennai."
  },
  {
    question: "How can I enroll in Code99 IT Academy courses?",
    answer:
      "Enrollment is simple: visit the Code99 IT Academy Chennai campus, choose your desired course, and complete registration. Their streamlined admission process, combined with expert guidance, free training, and low fees, makes joining the academy easy and convenient for every student."
  },
];

const AboutFaq = () => {
  return (
    <div className="faq-outer">
      <h2 className="faq-title common-heading">Frequently Asked Questions</h2>

      {/* Container that holds the scrollable content */}
      <div className="faq-wrapper">
        {/* The left content area (questions + answers) */}
        <div className="faq-content">
          {AboutfaqData.map((item, idx) => (
            <div className="faq-item" key={idx}>
              <div className="faq-question">{item.question}</div>
              <div className="faq-answer">{item.answer}</div>
            </div>
          ))}
        </div>

        {/* The right side is just the custom scrollbar visually — actual scrolling is on .faq-content */}
        {/* We keep the layout simple: both elements are within .faq-wrapper using flex. */}
      </div>
    </div>
  );
};

export default AboutFaq;
