import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Career.css";

gsap.registerPlugin(ScrollTrigger);

const Career = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        ".career-section h2",
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".career-section",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Timeline line grow animation
      gsap.to(".career-timeline", {
        maxHeight: "100%",
        duration: 2,
        ease: "none",
        scrollTrigger: {
          trigger: ".career-info",
          start: "top 60%",
          end: "bottom 40%",
          scrub: 1,
        },
      });

      // Info boxes stagger reveal
      gsap.fromTo(
        ".career-info-box",
        {
          opacity: 0,
          y: 50,
          x: -30,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          stagger: 0.3,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".career-info",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animate career role titles with glow
      gsap.fromTo(
        ".career-role h4",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".career-info",
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Year badges pop in
      gsap.fromTo(
        ".career-info h3",
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.25,
          duration: 0.6,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: ".career-info",
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Description paragraphs fade in
      gsap.fromTo(
        ".career-info-box > p",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.3,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".career-info",
            start: "top 55%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Skill chips cascade
      gsap.fromTo(
        ".career-chip",
        { opacity: 0, scale: 0.7, y: 15 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.06,
          duration: 0.5,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: ".career-chips-row",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div className="career-section section-container" ref={sectionRef}>
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Sr. Flutter Developer</h4>
                <h5>I-Engage (PSPL Advertising)</h5>
              </div>
              <h3>2025–NOW</h3>
            </div>
            <p>
              Architected multi-platform apps using MVVM & Clean Architecture.
              Implemented BLoC state management and optimized app startup time by
              30%. Built automated CI/CD pipelines using GitHub Actions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Flutter Developer</h4>
                <h5>Systos Technology</h5>
              </div>
              <h3>2022–2025</h3>
            </div>
            <p>
              Developed responsive UI/UX for 5+ mobile applications. Integrated
              REST APIs and Firebase services. Used Flutter Profiler to resolve
              memory leaks & janky animations. Managed 250+ screen codebase.
            </p>
          </div>
        </div>

        {/* Key Skills Chips */}
        <div className="career-chips-row">
          {[
            "Flutter & Dart",
            "BLoC / Riverpod",
            "Clean Architecture",
            "Firebase",
            "REST APIs",
            "CI/CD Pipelines",
            "GitHub Actions",
            "Unit Testing",
            "Performance Profiling",
            "HLS / DASH Streams",
          ].map((chip, i) => (
            <span key={i} className="career-chip">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
