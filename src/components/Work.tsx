import { useState, useCallback, useEffect, useRef } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Brocr",
    category: "Real Estate & Lead Management",
    tools: "GetX, Clean Architecture, Razorpay",
    image: "/images/broki.png",
    link: "https://play.google.com/store/apps/details?id=com.brocr",
  },
  {
    title: "VIX Digital",
    category: "OTT Streaming Platform",
    tools: "HLS/DASH, Razorpay, Firebase, GetX",
    image: "/images/callhq.png",
    link: "https://play.google.com/store/apps/details?id=com.vix",
  },
  {
    title: "Dainik Pradesh-Prakash",
    category: "News Application",
    tools: "GetX, Dynamic Categories, Flutter Navigation",
    image: "/images/whatsapp.png",
    link: "https://play.google.com/store/apps/details?id=com.dainik",
  },
  {
    title: "CarSee",
    category: "Car Buying & Selling",
    tools: "Riverpod, Provider, REST APIs",
    image: "/images/orrdr.png",
    link: "https://play.google.com/store/apps/details?id=com.carsee",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // GSAP scroll-triggered entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title slide in
      gsap.fromTo(
        ".work-section h2",
        { opacity: 0, y: 60, skewY: 3 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".work-section",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Carousel wrapper fade in & scale
      gsap.fromTo(
        ".carousel-wrapper",
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".work-section",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Animate slide transitions
  useEffect(() => {
    if (!contentRef.current) return;
    const slide = contentRef.current.querySelector(
      `.carousel-slide:nth-child(${currentIndex + 1})`
    );
    if (!slide) return;

    gsap.fromTo(
      slide.querySelector(".carousel-info"),
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
    );
    gsap.fromTo(
      slide.querySelector(".carousel-image-wrapper"),
      { opacity: 0, x: 30, scale: 0.95 },
      { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: "power2.out" }
    );
  }, [currentIndex]);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container" ref={contentRef}>
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="carousel-progress">
            <div
              className="carousel-progress-bar"
              style={{
                width: `${((currentIndex + 1) / projects.length) * 100}%`,
              }}
            ></div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
