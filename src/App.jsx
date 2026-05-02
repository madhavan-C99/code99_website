import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";
import Navbar from "./app/main/navbar/navbar";
import Course from './app/course/course';
import Footer from './app/main/footer/Footer';
import Home from "./app/Home/home";
import Contact from './app/Contact/contact';
import About from "./app/about_us/about_page/About";
import Privacypolicy from "./app/main/footer/Privacypolicy/privacypolicy";
import { BiPhone } from "react-icons/bi";
import { FaStar } from "react-icons/fa";
import ScrollToTopButton from "./app/scrolltotop/ScrollToTop";
import EnrollPopupFull from "./app/enrollpopup/EnrollPopUp";
import WhatsApp from "./app/whatsapp/Whatsapp";
import SocialBar from "./app/social_bar/SocialBar";
import AllProjects from "./app/Projects/AllProjects";
import "./app/main/navbar/navbar.css"

import './App.css'
import PopupManager from "./app/popupmanager/PopupManager";

function NotFound() {
  return (
    <div style={{ padding: 24 }}>
      <h2>Page not found</h2>
      <p>The requested path <strong>{window.location.pathname}</strong> does not exist.</p>
    </div>
  );
}


function AdditionalHomepageNavbar() {
  return (
    <div className="primary-nav-wrapper-p">
      <nav className="primary-nav-p">
        <div className="primary-phone-p">
          <p><BiPhone /></p>
          <p>+91 63745 10754</p>
        </div>

        <div className="primary-para-p">
          <p>
            Real success stories from their IT careers after training at Code99
            — 100% placement Support
          </p>
        </div>
      </nav>
    </div>
  );
}


function AppRoutes({ primenav, setPrimenav }) {
  // useLocation works only inside BrowserRouter context!
  const location = useLocation();

  useEffect(() => {
    // Dynamically set the state when the route changes
    setPrimenav(location.pathname === "/");
  }, [location.pathname, setPrimenav]);

  return (
    <>
      {primenav ? <AdditionalHomepageNavbar /> : null}
      <Navbar />
      <div style = {{paddingTop:'50px' }}></div>

      <PopupManager/>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course/:id" element={<Course />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Navigate to="/about" replace />} />
        <Route path="/Privacy" element={<Privacypolicy />} />
        <Route path="/projects" element={<AllProjects/>} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* <EnrollPopupFull/> */}

      <ScrollToTopButton/>

      <WhatsApp/>

      <SocialBar/>

      <Footer />
    </>
  );
}

function App() {
  const [primenav, setPrimenav] = useState(false);

  return (
    <BrowserRouter>
      <AppRoutes primenav={primenav} setPrimenav={setPrimenav} />
    </BrowserRouter>
  );
}


export default App;






