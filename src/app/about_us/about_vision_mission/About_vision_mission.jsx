import'../about_vision_mission/About_vision_mission.css';
import "../../common_css/Common.css";

import Mission from '../../../assets/AboutVisionMissionImgs/Mission.png';
import Vision from '../../../assets/AboutVisionMissionImgs/Vision.png';
import Value from '../../../assets/AboutVisionMissionImgs/Value.png';

export default function AboutVisionMission() {
  return (
    <section className="">
      <div className="common-section">      
        <h2 className="avm-title-vm common-heading">
        Mission <span className="common-highlight">Vision</span> Values
      </h2>
      </div>


      <div className="avm-cards-vm">
        {/* Mission */}
        <div className="avm-card-vm">
          <div className="avm-icon-vm">
            <img src={Mission} alt="Mission Icon" className="avm-img-vm" />
          </div>

          <h3 className="avm-card-title-vm">OUR
             <span className="avm-card-title-highlights-vm">MISSION</span>
             </h3>
          <p className="avm-card-text-vm">
           Code99 IT AcademyOur mission is to offer practical, affordable IT training that helps students build real skills, gain confidence, and achieve strong career opportunities through hands-on learning, expert guidance, and consistent placement support.
          </p>
        </div>

        {/* Vision */}
        <div className="avm-card-vm">
          <div className="avm-icon-vm">
            <img src={Vision} alt="Vision Icon" className="avm-img-vm" />
          </div>

          <h3 className="avm-card-title-vm">OUR 
            <span className="avm-card-title-highlights-vm">VISION</span>
            </h3>
          <p className="avm-card-text-vm">
            Our vision is to be Chennai’s most trusted offline IT training academy, known for practical learning, skilled trainers, and successful student placements that transform beginners into confident, job-ready IT professionals.
          </p>
        </div>

        {/* Values */}
        <div className="avm-card-vm">
          <div className="avm-icon-vm">
            <img src={Value} alt="Values Icon" className="avm-img-vm" />
          </div>

          <h3 className="avm-card-title-vm">OUR 
            <span className="avm-card-title-highlights-vm">VALUES</span>
            </h3>
          <p className="avm-card-text-vm">
            We value practical learning, student success, affordability, integrity, discipline, and personal support—ensuring every learner receives the guidance, skills, and confidence needed to grow and succeed in the IT industry.
          </p>
        </div>
      </div>
    </section>
  );
}
