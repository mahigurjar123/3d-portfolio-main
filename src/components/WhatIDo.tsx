import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/WhatIDo.css";

gsap.registerPlugin(ScrollTrigger);

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Big title reveal with split effect
      gsap.fromTo(
        ".what-box:first-child h2",
        { opacity: 0, x: -100, skewX: -10 },
        {
          opacity: 1,
          x: 0,
          skewX: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".whatIDO",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards stagger in from bottom
      gsap.fromTo(
        ".what-content",
        { opacity: 0, y: 80, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".what-box-in",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Individual card headings pop
      gsap.fromTo(
        ".what-content h3",
        { opacity: 0, y: 30, letterSpacing: "5px" },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "1px",
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".what-box-in",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Tags cascade in
      gsap.fromTo(
        ".what-tags",
        { opacity: 0, scale: 0.7, y: 15 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.05,
          duration: 0.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".what-box-in",
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Dashed border SVG stroke animation
      gsap.fromTo(
        ".what-border1 line, .what-border2 line",
        { strokeDashoffset: 300 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".what-box-in",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    // Touch device click toggle
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }

    return () => {
      ctx.revert();
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO" ref={sectionRef}>
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>

          {/* Card 1 */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>CROSS-PLATFORM APPS</h3>
              <h4>High-Performance Mobile &amp; Web Apps</h4>
              <p>
                I build scalable, cross-platform applications using Flutter
                and Dart. From UI/UX to complex state management and REST API
                integrations.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Flutter &amp; Dart</div>
                <div className="what-tags">Clean Architecture</div>
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">Firebase</div>
                <div className="what-tags">Unit Testing</div>
                <div className="what-tags">MVVM</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>STATE MANAGEMENT &amp; CI/CD</h3>
              <h4>Shipping Reliable Apps</h4>
              <p>
                I ensure 99.8% crash-free sessions and automate deployments
                using robust CI/CD pipelines, making sure your product scales
                perfectly.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">BLoC / Riverpod</div>
                <div className="what-tags">GetX / Provider</div>
                <div className="what-tags">GitHub Actions</div>
                <div className="what-tags">Codemagic</div>
                <div className="what-tags">App Store &amp; Play Console</div>
                <div className="what-tags">Performance Profiling</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);
    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
