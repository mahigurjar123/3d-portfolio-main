import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/About.css";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Animate the title with a glowing reveal
      gsap.fromTo(
        ".about-me h3",
        {
          opacity: 0,
          x: -80,
          letterSpacing: "15px",
        },
        {
          opacity: 1,
          x: 0,
          letterSpacing: "7px",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-section",
            start: "top 80%",
            end: "top 30%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animate each word in the paragraph
      const words = section.querySelectorAll(".about-word");
      gsap.fromTo(
        words,
        {
          opacity: 0.15,
          y: 10,
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.03,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-section",
            start: "top 70%",
            end: "bottom 50%",
            scrub: 1,
          },
        }
      );

      // Animate stats counters
      const statNumbers = section.querySelectorAll(".stat-number");
      statNumbers.forEach((el) => {
        const target = parseInt(el.getAttribute("data-target") || "0");
        const suffix = el.getAttribute("data-suffix") || "";
        gsap.fromTo(
          el,
          { innerText: "0" },
          {
            innerText: target,
            duration: 2,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            onUpdate: function () {
              const val = Math.round(
                parseFloat((el as HTMLElement).innerText)
              );
              (el as HTMLElement).innerText = val + suffix;
            },
          }
        );
      });

      // Stat cards stagger animation
      gsap.fromTo(
        ".about-stat-card",
        {
          opacity: 0,
          y: 40,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Glowing line animation
      gsap.fromTo(
        ".about-glow-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".about-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Split text into words for animation
  const aboutText =
    "Innovative Senior Flutter Developer with 3+ years of experience architecting scalable, high-performance cross-platform applications for Android, iOS, and Web. Expert in Clean Architecture (MVVM/Clean) and advanced State Management (BLoC, Riverpod, GetX). Successfully managed 250+ screens achieving 99.8% crash-free sessions. Proficient in Unit/Widget Testing, CI/CD automation, and complex REST/Firebase integrations.";

  const words = aboutText.split(" ");

  return (
    <div className="about-section" id="about" ref={sectionRef}>
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <div className="about-glow-line"></div>
        <p className="para">
          {words.map((word, i) => (
            <span key={i} className="about-word">
              {word}{" "}
            </span>
          ))}
        </p>
        <div className="about-stats">
          <div className="about-stat-card">
            <span
              className="stat-number"
              data-target="3"
              data-suffix="+"
            >
              0
            </span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="about-stat-card">
            <span
              className="stat-number"
              data-target="250"
              data-suffix="+"
            >
              0
            </span>
            <span className="stat-label">Screens Built</span>
          </div>
          <div className="about-stat-card">
            <span
              className="stat-number"
              data-target="99"
              data-suffix=".8%"
            >
              0
            </span>
            <span className="stat-label">Crash-Free</span>
          </div>
          <div className="about-stat-card">
            <span
              className="stat-number"
              data-target="10"
              data-suffix="+"
            >
              0
            </span>
            <span className="stat-label">Apps Delivered</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
