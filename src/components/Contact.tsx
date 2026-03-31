import { useEffect, useRef } from "react";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title magnetic reveal
      gsap.fromTo(
        ".contact-section h3",
        { opacity: 0, y: 50, letterSpacing: "20px" },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "initial",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Contact boxes stagger
      gsap.fromTo(
        ".contact-box",
        { opacity: 0, y: 60, x: -20 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          stagger: 0.2,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-flex",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Social links stagger with color flash
      gsap.fromTo(
        ".contact-social",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".contact-flex",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Footer text reveal
      gsap.fromTo(
        ".contact-box h2",
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-flex",
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Glowing divider line
      gsap.fromTo(
        ".contact-divider",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div className="contact-section section-container" id="contact" ref={sectionRef}>
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-divider"></div>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:mahigurjar201@gmail.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                Email — mahigurjar201@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.Tech Computer Science, IPS Academy, Indore — 2018–2022
            </p>
            <p>
              IT Park, Indore M.P. | +91 9993722900
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/mahigurjar123"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/mahendragurjar"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://mahendragurjar-portfolios.netlify.app/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Portfolio <MdArrowOutward />
            </a>
            <a
              href="/Mahendra_Gurjar_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social contact-resume"
            >
              Resume <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Mahendra Gurjar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
