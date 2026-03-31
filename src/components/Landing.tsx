import { PropsWithChildren, useEffect } from "react";
import { gsap } from "gsap";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    // Animate "Hello! I'm" greeting
    tl.fromTo(
      ".landing-intro h2",
      { opacity: 0, y: 30, letterSpacing: "15px" },
      {
        opacity: 1,
        y: 0,
        letterSpacing: "2px",
        duration: 1,
        ease: "power3.out",
      }
    );

    // Animate name MAHENDRA with stagger per char
    tl.fromTo(
      ".landing-intro h1",
      { opacity: 0, y: 60, skewX: -5 },
      {
        opacity: 1,
        y: 0,
        skewX: 0,
        duration: 1.2,
        ease: "power4.out",
      },
      "-=0.5"
    );

    // Animate role info
    tl.fromTo(
      ".landing-info h3",
      { opacity: 0, x: 40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.7"
    );

    tl.fromTo(
      ".landing-info h2",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.5"
    );

    // Pulsing glow on name
    gsap.to(".landing-intro h1", {
      textShadow: "0 0 40px rgba(94, 234, 212, 0.3)",
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
      delay: 1.5,
    });

    // Floating animation on the intro block
    gsap.to(".landing-intro", {
      y: -8,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
      delay: 2,
    });

    // Scroll indicator fade in
    tl.fromTo(
      ".scroll-indicator",
      { opacity: 0, y: -10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
      },
      "-=0.3"
    );
  }, []);

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              MAHENDRA
              <br />
              <span>GURJAR</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Sr. Flutter</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Developer</div>
              <div className="landing-h2-2">Mobile</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Mobile</div>
              <div className="landing-h2-info-1">Developer</div>
            </h2>
          </div>

          {/* Scroll indicator */}
          <div className="scroll-indicator">
            <div className="scroll-mouse">
              <div className="scroll-wheel"></div>
            </div>
            <span>Scroll</span>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
