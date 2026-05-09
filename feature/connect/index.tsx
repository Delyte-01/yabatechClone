"use client"
import { useRef } from "react";
import { Radio, ExternalLink, Smartphone } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaFacebook } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);



// ─── Sub-components ───────────────────────────────────────────────────────────

function FacebookCard() {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const iconWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    gsap.to(cardRef.current, {
      y: -6,
      boxShadow: "0 24px 48px rgba(24,119,242,0.18)",
      borderColor: "rgba(24,119,242,0.3)",
      duration: 0.3,
      ease: "power2.out",
    });
    gsap.to(iconWrapRef.current, {
      scale: 1.1,
      rotate: -6,
      duration: 0.3,
      ease: "back.out(1.5)",
    });
    gsap.to(glowRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.35,
      ease: "power2.out",
    });
  };
  const handleLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
      borderColor: "rgba(0,0,0,0.08)",
      duration: 0.3,
      ease: "power2.inOut",
    });
    gsap.to(iconWrapRef.current, {
      scale: 1,
      rotate: 0,
      duration: 0.3,
      ease: "power2.inOut",
    });
    gsap.to(glowRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.3,
      ease: "power2.inOut",
    });
  };

  return (
    <a
      ref={cardRef}
      href="#"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      aria-label="Follow us on Facebook"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        borderRadius: "20px",
        padding: "40px 24px",
        background: "#fff",
        border: "1.5px solid rgba(0,0,0,0.08)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        textDecoration: "none",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow blob */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 40%, rgba(24,119,242,0.08) 0%, transparent 70%)",
          opacity: 0,
          scale: "0.8",
          pointerEvents: "none",
        }}
      />

      <div
        ref={iconWrapRef}
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "20px",
          background: "linear-gradient(135deg, #1877f2, #0c5fd6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(24,119,242,0.3)",
        }}
      >
        <FaFacebook size={34} color="#fff" fill="#fff" />
      </div>

      <div style={{ textAlign: "center" }}>
        <p
          style={{
            fontWeight: 800,
            fontSize: "16px",
            color: "#0f1f3d",
            margin: "0 0 4px",
            letterSpacing: "-0.01em",
          }}
        >
          Facebook
        </p>
        <p
          style={{
            fontSize: "12.5px",
            color: "#9ca3af",
            margin: 0,
            fontWeight: 500,
          }}
        >
          Follow our page
        </p>
      </div>

      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
          fontSize: "12px",
          fontWeight: 700,
          color: "#1877f2",
          letterSpacing: "0.04em",
        }}
      >
        @yabatech <ExternalLink size={11} />
      </span>
    </a>
  );
}

function AlumniAppCard() {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const shimmerRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    gsap.to(cardRef.current, {
      y: -6,
      scale: 1.02,
      duration: 0.3,
      ease: "power2.out",
    });
    gsap.to(badgeRef.current, {
      rotate: 8,
      scale: 1.08,
      duration: 0.3,
      ease: "back.out(2)",
    });
    gsap.fromTo(
      shimmerRef.current,
      { x: "-100%", opacity: 0.6 },
      { x: "200%", opacity: 0, duration: 0.7, ease: "power2.inOut" }
    );
  };
  const handleLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.inOut",
    });
    gsap.to(badgeRef.current, {
      rotate: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.inOut",
    });
  };

  return (
    <a
      ref={cardRef}
      href="#"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      aria-label="Download Alumni Profile on Google Play"
      style={{
        display: "flex",
        borderRadius: "22px",
        padding: "28px 28px",
        background:
          "linear-gradient(135deg, #0a1520 0%, #0f2035 60%, #0a1a28 100%)",
        textDecoration: "none",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        alignItems: "center",
        gap: "20px",
        boxShadow: "0 16px 48px rgba(0,0,0,0.22)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Shimmer sweep */}
      <div
        ref={shimmerRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "60%",
          height: "100%",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
          pointerEvents: "none",
          transform: "translateX(-100%)",
        }}
      />

      {/* Star/dot background */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(0,196,106,0.07) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          pointerEvents: "none",
        }}
      />

      {/* Text */}
      <div style={{ flex: 1, position: "relative" }}>
        <p
          style={{
            fontSize: "10.5px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.45)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            margin: "0 0 3px",
          }}
        >
          GET IT ON
        </p>
        <p
          style={{
            fontSize: "22px",
            fontWeight: 900,
            color: "#fff",
            margin: "0 0 6px",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Google Play
        </p>
        <p
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.5)",
            margin: 0,
            fontWeight: 500,
          }}
        >
          Alumni Profile App
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            marginTop: "12px",
            background: "rgba(0,196,106,0.15)",
            border: "1px solid rgba(0,196,106,0.3)",
            borderRadius: "20px",
            padding: "5px 12px",
          }}
        >
          <Smartphone size={12} color="#00c46a" />
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#00c46a" }}>
            Free Download
          </span>
        </div>
      </div>

      {/* App badge */}
      <div
        ref={badgeRef}
        style={{
          flexShrink: 0,
          width: "60px",
          height: "60px",
          borderRadius: "16px",
          background: "linear-gradient(135deg, #00c46a, #00a857)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(0,196,106,0.35)",
          position: "relative",
        }}
      >
        <span
          style={{
            fontWeight: 900,
            fontSize: "16px",
            color: "#fff",
            lineHeight: 1,
          }}
        >
          YT
        </span>
        <span
          style={{
            fontSize: "8px",
            color: "rgba(255,255,255,0.7)",
            fontWeight: 600,
            letterSpacing: "0.08em",
            marginTop: "2px",
          }}
        >
          ALUMNI
        </span>
      </div>
    </a>
  );
}

function RadioCard() {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const iconWrapRef = useRef<HTMLDivElement>(null);
  const waveRefs = useRef<HTMLDivElement[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);

  // Animate wave bars on mount (infinite)
 useGSAP(() => {
   waveRefs.current.forEach((el, i) => {
     if (!el) return;
     gsap.to(el, {
       scaleY: 0.3,
       duration: 0.4 + i * 0.15,
       repeat: -1,
       yoyo: true,
       ease: "sine.inOut",
       delay: i * 0.12,
     });
   });
 }, []);
  const handleEnter = () => {
    gsap.to(cardRef.current, {
      y: -6,
      boxShadow: "0 24px 48px rgba(79,70,229,0.18)",
      borderColor: "rgba(79,70,229,0.3)",
      duration: 0.3,
      ease: "power2.out",
    });
    gsap.to(iconWrapRef.current, {
      scale: 1.1,
      rotate: 6,
      duration: 0.3,
      ease: "back.out(1.5)",
    });
    gsap.to(glowRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.35,
      ease: "power2.out",
    });
  };
  const handleLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
      borderColor: "rgba(0,0,0,0.08)",
      duration: 0.3,
      ease: "power2.inOut",
    });
    gsap.to(iconWrapRef.current, {
      scale: 1,
      rotate: 0,
      duration: 0.3,
      ease: "power2.inOut",
    });
    gsap.to(glowRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.3,
      ease: "power2.inOut",
    });
  };

  return (
    <a
      ref={cardRef}
      href="#"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      aria-label="Listen to Yabatech Radio"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        borderRadius: "20px",
        padding: "40px 24px",
        background: "#fff",
        border: "1.5px solid rgba(0,0,0,0.08)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        textDecoration: "none",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow blob */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 40%, rgba(79,70,229,0.07) 0%, transparent 70%)",
          opacity: 0,
          pointerEvents: "none",
        }}
      />

      <div
        ref={iconWrapRef}
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "20px",
          background: "linear-gradient(135deg, #6366f1, #4f46e5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(99,102,241,0.35)",
          position: "relative",
        }}
      >
        <Radio size={32} color="#fff" />

        {/* Live dot */}
        <div
          style={{
            position: "absolute",
            top: "8px",
            right: "8px",
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#ef4444",
            border: "2px solid rgba(255,255,255,0.6)",
          }}
        />
      </div>

      <div style={{ textAlign: "center" }}>
        <p
          style={{
            fontWeight: 800,
            fontSize: "16px",
            color: "#0f1f3d",
            margin: "0 0 4px",
            letterSpacing: "-0.01em",
          }}
        >
          Yabatech Radio
        </p>
        <p
          style={{
            fontSize: "12.5px",
            color: "#9ca3af",
            margin: 0,
            fontWeight: 500,
          }}
        >
          Tune in live
        </p>
      </div>

      {/* Animated sound wave bars */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          height: "22px",
        }}
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) waveRefs.current[i] = el;
            }}
            style={{
              width: "4px",
              height: "100%",
              borderRadius: "2px",
              background: "linear-gradient(180deg, #6366f1, #4f46e5)",
              transformOrigin: "center",
            }}
          />
        ))}
        <span
          style={{
            fontSize: "11.5px",
            fontWeight: 700,
            color: "#6366f1",
            marginLeft: "4px",
            letterSpacing: "0.04em",
          }}
        >
          LIVE
        </span>
      </div>
    </a>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function ConnectWithUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Heading
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: -18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
        }
      );

      // Divider line grows outward
      gsap.fromTo(
        dividerRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
        }
      );

      // Cards stagger in
      gsap.fromTo(
        ".connect-card",
        { opacity: 0, y: 32, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      style={{
        background: "linear-gradient(160deg, #f8fafc 0%, #eef2f7 100%)",
        padding: "72px 24px",
        position: "relative",
        overflow: "hidden",
        borderTop: "3px solid transparent",
        backgroundClip: "padding-box",
      }}
    >
      {/* Top gradient border */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background:
            "linear-gradient(90deg, #1877f2 0%, #00c46a 50%, #6366f1 100%)",
        }}
      />

      {/* BG decorative circles */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-60px",
          left: "-60px",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(24,119,242,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-40px",
          right: "-40px",
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2
            ref={headingRef}
            style={{
              fontSize: "clamp(1.5rem, 3vw, 4rem)",
              fontWeight: 900,
             
              margin: "0 0 14px",
              letterSpacing: "-0.03em",
              opacity: 0,
            }}
            className="font-poppins text-primary"
          >
            Connect{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #1877f2, #6366f1)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              With Us
            </span>
          </h2>
          <div
            ref={dividerRef}
            style={{
              height: "3px",
              width: "60px",
              margin: "0 auto",
              borderRadius: "2px",
              background: "linear-gradient(90deg, #1877f2, #6366f1)",
              transformOrigin: "center",
              transform: "scaleX(0)",
            }}
          />
          <p
            style={{
              fontSize: "14.5px",
              color: "#6b7280",
              marginTop: "14px",
              maxWidth: "420px",
              margin: "14px auto 0",
              lineHeight: 1.65,
            }}
          >
            Stay connected with the Yabatech community across all platforms.
          </p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          <div className="connect-card" style={{ opacity: 0 }}>
            <FacebookCard />
          </div>
          <div className="connect-card" style={{ opacity: 0 }}>
            <AlumniAppCard />
          </div>
          <div className="connect-card" style={{ opacity: 0 }}>
            <RadioCard />
          </div>
        </div>
      </div>
    </section>
  );
}
