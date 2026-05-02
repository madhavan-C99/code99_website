import { useEffect, useState } from "react";
import CoursePopup from "../coursepopup/Coursepopup";
import EnrollPopupFull from "../enrollpopup/EnrollPopUp";

export default function PopupManager() {
  const [activePopup, setActivePopup] = useState(null);
  const [formReady, setFormReady] = useState(false);
  const [formShown, setFormShown] = useState(false);

  useEffect(() => {
    const courseTimer = setTimeout(() => {
      setActivePopup("course");
    }, 6000);

    const formTimer = setTimeout(() => {
      setFormReady(true);
    }, 40000);

    return () => {
      clearTimeout(courseTimer);
      clearTimeout(formTimer);
    };
  }, []);

  function handleCloseCourse() {
    setActivePopup(null);

    if (formReady && !formShown) {
      setActivePopup("form");
      setFormShown(true);
    }
  }

  useEffect(() => {
    if (formReady && activePopup === null && !formShown) {
      setActivePopup("form");
      setFormShown(true);
    }
  }, [formReady, activePopup, formShown]);

  function handleCloseForm() {
    setActivePopup(null);
  }

  return (
    <>
      {activePopup === "course" && (
        <CoursePopup onClose={handleCloseCourse} />
      )}

      {activePopup === "form" && (
        <EnrollPopupFull onClose={handleCloseForm} />
      )}
    </>
  );
}
