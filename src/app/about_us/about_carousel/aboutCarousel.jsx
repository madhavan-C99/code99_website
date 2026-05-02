import React, { useEffect, useState } from "react";
import "./AboutCarousel.css";
import "../../common_css/Common.css";

import slide1 from "../../../assets/AboutCarouselImages/about_carousel_all.png";
import slide2 from "../../../assets/AboutCarouselImages/about_carousel_harini.png";
import slide3 from "../../../assets/AboutCarouselImages/about_carousel_saravanan.png";
import slide4 from "../../../assets/AboutCarouselImages/about_carousel_madhavan.png";
import slide5 from "../../../assets/AboutCarouselImages/about_carousel_tharun.png";
import slide6 from "../../../assets/AboutCarouselImages/about_carousel_saliheen.png";

export default function AboutCarousel() {
  // ORIGINAL images (visible slides)
  const originalImages = [slide1, slide2, slide3, slide4, slide5, slide6];

  // duplicate first at end for seamless looping
  const slides = [...originalImages, originalImages[0]];

  // state
  const [index, setIndex] = useState(0); // current slide index (0..slideCount for duplicate)
  const [isTransitioning, setIsTransitioning] = useState(true); // toggle CSS transition on/off
  const [isPaused, setIsPaused] = useState(false); // pause on hover or manual interaction
  const [lastInteraction, setLastInteraction] = useState(0); // used to restart autoplay after clicks

  // config (easy to change)
  const slideCount = originalImages.length;
  const slideDuration = 3000; // ms between auto-slides
  const transitionTime = 600; // ms for CSS transition (keep in sync with CSS)

  // Auto-play effect:
  // - depends on isPaused and lastInteraction so clicking a dot restarts the interval
  useEffect(() => {
    if (isPaused) return undefined; // do not start interval when paused

    const id = setInterval(() => {
      setIndex((prev) => prev + 1);
      setIsTransitioning(true); // ensure transition is enabled for the slide movement
    }, slideDuration);

    return () => clearInterval(id);
  }, [isPaused, lastInteraction, slideDuration]);

  // cleanup on unmount (defensive)
  useEffect(() => {
    return () => {
      // nothing to clear here because each interval is cleared by the effect's cleanup
    };
  }, []);

  // when transition ends, handle the duplicated-slide jump
  const handleTransitionEnd = () => {
    // if we have moved to the duplicate (index === slideCount)
    if (index === slideCount) {
      // disable transition and jump to real first slide (index 0) without animation
      setIsTransitioning(false);
      setIndex(0);

      // re-enable transition on next paint so subsequent slides animate
      requestAnimationFrame(() => {
        // small timeout ensures the DOM has applied the transform with no transition
        setTimeout(() => setIsTransitioning(true), 20);
      });
    }
  };

  // clicking a dot jumps to that slide and restarts the auto timer
  const goToSlide = (i) => {
    setIndex(i);
    setIsTransitioning(true);
    // un-pause autoplay and signal an interaction to restart interval timing
    setIsPaused(false);
    setLastInteraction(Date.now());
  };

  // pause on hover
  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    // resume autoplay when mouse leaves and restart the interval cadence
    setIsPaused(false);
    setLastInteraction(Date.now());
  };

  // compute translate percent for track
  const translateX = -(index * 100);

  return (
    <div className="about-carousel">
      <div
        className="carousel-viewport"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-roledescription="carousel"
      >
        <div
          className={`carousel-track ${isTransitioning ? "with-transition" : "no-transition"}`}
          style={{
            transform: `translateX(${translateX}%)`,
            transitionDuration: isTransitioning ? `${transitionTime}ms` : "0ms",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((src, idx) => (
            <div className="carousel-slide" key={idx} role="group" aria-roledescription="slide" aria-label={`Slide ${idx + 1}`}>
              <img src={src} alt={`about slide ${idx + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div className="indicators" role="tablist" aria-label="Slide indicators">
        {originalImages.map((_, i) => {
          // Active when logical index (0..slideCount-1) matches
          const active = i === (index % slideCount);
          return (
            <button
              key={i}
              className={`slide-indicator ${active ? "active" : ""}`}
              onClick={() => goToSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-pressed={active}
            />
          );
        })}
      </div>
    </div>
  );
}
