"use client"
import { useRef, useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export default function BackToTop() {
  const btnRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<SVGCircleElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState<boolean>(false);

  const RADIUS = 22;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  // Show/hide + scroll progress
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;

      setVisible(scrollTop > 300);

      if (progressRef.current) {
        const offset = CIRCUMFERENCE - progress * CIRCUMFERENCE;
        progressRef.current.style.strokeDashoffset = String(offset);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [CIRCUMFERENCE]);

  // Animate in/out when visibility changes
  useGSAP(() => {
    if (visible) {
      gsap.to(btnRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.4,
        ease: "back.out(1.7)",
      });
    } else {
      gsap.to(btnRef.current, {
        opacity: 0,
        scale: 0.7,
        y: 16,
        duration: 0.3,
        ease: "power2.in",
      });
    }
  }, [visible]);

  const handleMouseEnter = () => {
    gsap.to(btnRef.current, { scale: 1.1, duration: 0.22, ease: "power2.out" });
    gsap.to(arrowRef.current, { y: -3, duration: 0.22, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(btnRef.current, { scale: 1, duration: 0.25, ease: "power2.inOut" });
    gsap.to(arrowRef.current, { y: 0, duration: 0.25, ease: "power2.inOut" });
  };

  const handleClick = () => {
    // Arrow shoots up then resets
    gsap.fromTo(
      arrowRef.current,
      { y: 0, opacity: 1 },
      {
        y: -10,
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          gsap.fromTo(
            arrowRef.current,
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.25, ease: "power2.out" }
          );
        },
      }
    );
    gsap.to(window, { scrollTo: 0, duration: 0.9, ease: "power3.inOut" });
  };

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label="Back to top"
      style={{
        position: "fixed",
        bottom: "32px",
        right: "32px",
        zIndex: 999,
        width: "52px",
        height: "52px",
        borderRadius: "50%",
        border: "none",
        background: "linear-gradient(135deg, #0f2035 0%, #1a3a5c 100%)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.12)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0,
        transform: "scale(0.7) translateY(16px)",
        padding: 0,
      }}
    >
      {/* SVG progress ring */}
      <svg
        width="52"
        height="52"
        viewBox="0 0 52 52"
        style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="2.5"
        />
        {/* Progress */}
        <circle
          ref={progressRef}
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="#00c46a"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
      </svg>

      {/* Arrow icon */}
      <span
        ref={arrowRef}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <ArrowUp size={18} color="#fff" strokeWidth={2.5} />
      </span>
    </button>
  );
}
