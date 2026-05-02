// import React, { useEffect, useRef, useState } from "react";
// import "../coursepopup/Coursepopup.css";

// export default function CoursePopup({ onClose }) {
//   const [visible, setVisible] = useState(false);
//   const popupRef = useRef(null);

//   useEffect(() => {
//     requestAnimationFrame(() => setVisible(true));
//   }, []);

//   function close() {
//     setVisible(false);
//     setTimeout(() => {
//       onClose();
//     }, 300);
//   }

//   return (
//     <div className={`course-overlay ${visible ? "show" : ""}`}>
//       <div
//         className={`course-card ${visible ? "slide" : ""}`}
//         ref={popupRef}
//       >
//         <button className="course-close" onClick={close}>
//           ×
//         </button>

//         <h2 className="course-title">
//           Upcoming <span>Batches</span>
//         </h2>

//         <div className="table-wrapper">
//           <table>
//             <thead>
//               <tr>
//                 <th>Batch Open on</th>
//                 <th>Courses</th>
//                 <th>Course Plans</th>
//                 <th>Timing</th>
//                 <th>Sessions</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>16/02/2026</td>
//                 <td>Full Stack Python</td>
//                 <td><span className="tag fast">Fast track 3 months</span></td>
//                 <td>11:30 to 3:00 pm<br /><small className="hrs-badge">2.5 - 3 hrs/day</small></td>
//                 <td>Mon - Sat</td>
//               </tr>

//               <tr>
//                 <td>16/02/2026</td>
//                 <td>Full Stack Java</td>
//                 <td><span className="tag fast">Fast track 3 months</span></td>
//                 <td>11:30 to 3:00 pm<br /><small className="hrs-badge">2.5 - 3 hrs/day</small></td>
//                 <td>Mon - Sat</td>
//               </tr>

//               <tr>
//                 <td>16/02/2026</td>
//                 <td>MERN Stack</td>
//                 <td><span className="tag fast">Fast track 3 months</span></td>
//                 <td>11:30 to 3:00 pm<br /><small className="hrs-badge">2.5 - 3 hrs/day</small></td>
//                 <td>Mon - Sat</td>
//               </tr>

//               <tr>
//                 <td>16/02/2026</td>
//                 <td>Digital Marketing</td>
//                 <td><span className="tag fast">Fast track 3 months</span></td>
//                 <td>7:30 to 9:30 am<br /><small className="hrs-badge">2.5 - 3 hrs/day</small></td>
//                 <td>Mon - Sat</td>
//               </tr>

//               <tr>
//                 <td>16/02/2026</td>
//                 <td>Full Stack Python</td>
//                 <td><span className="tag regular">Regular 5 months</span></td>
//                 <td>11:30 to 1:00 pm<br /><small className="hrs-badge"> 1 - 1.5 hrs/day</small></td>
//                 <td>Mon - Sat</td>
//               </tr>

//               <tr>
//                 <td>16/02/2026</td>
//                 <td>Full Stack Java</td>
//                 <td><span className="tag regular">Regular 5 months</span></td>
//                 <td>11:30 to 1:00 pm<br /><small className="hrs-badge">1 - 1.5 hrs/day</small></td>
//                 <td>Mon - Sat</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }








import React, { useEffect, useRef, useState } from "react";
import "../coursepopup/Coursepopup1.css";

export default function CoursePopup({ onClose }) {
  const [visible, setVisible] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  function close() {
    setVisible(false);
    setTimeout(() => {
      onClose();
    }, 300);
  }

  return (
    <div className={`course-overlay ${visible ? "show" : ""}`}>
      <div
        className={`course-card ${visible ? "slide" : ""}`}
        ref={popupRef}
      >
        <button className="course-close" onClick={close} style = {{color:'black'}}>
          ×
        </button>

        <h2 className="course-title">
          2nd Year Anniversary <span>Celebration</span>
        </h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Courses</th>
                <th>Course Plans</th>
                <th>Sessions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Full Stack Python</td>
                <td> <span className="tag fast"> Pay After Placement </span> </td>
                <td>Mon - Sat</td>
              </tr>
              <tr>
                <td>Full Stack Java</td>
                <td> <span className="tag fast"> Pay After Placement </span> </td>
                <td>Mon - Sat</td>
              </tr>
              <tr>
                <td>MERN Stack</td>
                <td> <span className="tag fast"> Pay After Placement </span> </td>
                <td>Mon - Sat</td>
              </tr>
              <tr>
                <td>Digital Marketing</td>
                <td> <span className="tag fast"> Pay After Placement </span> </td>
                <td>Mon - Sat</td>
              </tr>
              <tr>
                <td>Ui Ux</td>
                <td> <span className="tag fast"> Pay After Placement </span> </td>
                <td>Mon - Sat</td>
              </tr>
              <tr>
                <td>Data Analytics</td>
                <td> <span className="tag fast"> Pay After Placement </span> </td>
                <td>Mon - Sat</td>
              </tr>
              <tr>
                <td>Full Stack Python</td>
                <td> <span className="tag regular"> Online </span> </td>
                <td>Mon - Sat</td>
              </tr>
              <tr>
                <td>Full Stack Java</td>
                <td> <span className="tag regular"> Online </span> </td>
                <td>Mon - Sat</td>
              </tr>
              <tr>
                <td>Data Analytics</td>
                <td> <span className="tag regular"> Online </span> </td>
                <td>Mon - Sat</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}