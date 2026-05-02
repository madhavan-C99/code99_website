import React from 'react'
import AboutUs from '../About/Aboutus'
import AboutCarousel from '../about_carousel/aboutCarousel'
import AboutVisionMission from '../about_vision_mission/About_vision_mission'
import AboutLastCta from '../about_last_cta/Aboutlastcta'
import AboutFaq from '../about_faq/About_faq'
import Team from '../about_team/Team'
import StudentsPrefer from "../../whychooseus/StudentsPrefer"
//meta data

import "../../common_css/Common.css";
import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet'
export default function About() {
  return (
    
    <>
    <HelmetProvider>
        <Helmet>
          <title>About Us - Code99 IT Academy Best IT Training Institute Chennai</title>
          <meta
            name="description"
            content={ "Code99 IT Academy is the best IT training institute in Chennai offering practical learning, affordable fees, expert trainers, and strong placement support for all career-focused students."}
          />
          <meta
            name="keywords"
            content="Best IT Training Institute Chennai, Software Training Chennai, IT Courses Chennai, Full Stack Training Chennai, Digital Marketing Course Chennai"
          />
        </Helmet>
      </HelmetProvider>
    <AboutCarousel/>
    <AboutUs/>
    <AboutVisionMission/>
    <StudentsPrefer/>
    <Team/>
    <AboutLastCta/>
    <AboutFaq/>
    </>
  )
}
