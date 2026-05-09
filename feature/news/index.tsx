"use client"
import { useRef, useState } from "react";
import { Play, Calendar, ArrowRight, Volume2 } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Types ────────────────────────────────────────────────────────────────────

interface NewsItem {
  image: string | null;
  badge?: string;
  title: string;
  date: string;
  category?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const newsItems: NewsItem[] = [
  {
    image:
      "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=120",
    title: "YASUG Election Voters List Released",
    date: "Apr 29, 2026 09:02 am",
    category: "Elections",
  },
  {
    image: null,
    badge: "DISCLAIMER",
    title: "Attention: Important Notice to All Students",
    date: "Apr 22, 2026 04:31 pm",
    category: "Urgent",
  },
  {
    image:
      "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=120",
    title: "Yabatech Students' Union Election 2026",
    date: "Apr 15, 2026 03:37 pm",
    category: "Elections",
  },
  {
    image:
      "https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=120",
    title: "New Academic Session Commencement Date Announced",
    date: "Apr 10, 2026 10:15 am",
    category: "Academic",
  },
];

// ─── NewsCard ─────────────────────────────────────────────────────────────────

interface NewsCardProps {
  item: NewsItem;
  index: number;
}

function NewsCard({ item}: NewsCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  const isUrgent = item.badge === "DISCLAIMER";
  const categoryColor: Record<string, string> = {
    Elections: "#2563eb",
    Urgent: "#dc2626",
    Academic: "#059669",
  };
  const catColor = item.category
    ? categoryColor[item.category] ?? "#6b7280"
    : "#6b7280";

  const handleEnter = () => {
    gsap.to(cardRef.current, {
      y: -3,
      boxShadow: "0 12px 32px rgba(0,0,0,0.1)",
      duration: 0.25,
      ease: "power2.out",
    });
    gsap.to(imgRef.current, {
      scale: 1.08,
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(arrowRef.current, {
      x: 5,
      opacity: 1,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  const handleLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      duration: 0.3,
      ease: "power2.inOut",
    });
    gsap.to(imgRef.current, { scale: 1, duration: 0.3, ease: "power2.inOut" });
    gsap.to(arrowRef.current, {
      x: 0,
      opacity: 0,
      duration: 0.2,
      ease: "power2.inOut",
    });
  };

  return (
    <a
      ref={cardRef}
      href="#"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="news-card"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        background: "#fff",
        borderRadius: "14px",
        padding: "14px 16px",
        textDecoration: "none",
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        cursor: "pointer",
        opacity: 0,
        transform: "translateX(30px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left accent bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "20%",
          height: "60%",
          width: "3px",
          borderRadius: "0 3px 3px 0",
          background: catColor,
        }}
      />

      {/* Thumbnail */}
      <div
        style={{
          flexShrink: 0,
          width: "64px",
          height: "64px",
          borderRadius: "10px",
          overflow: "hidden",
          background: isUrgent ? "#fef2f2" : "#f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: isUrgent
            ? "1.5px solid #fecaca"
            : "1px solid rgba(0,0,0,0.07)",
        }}
      >
        {item.image ? (
          <div
            ref={imgRef}
            style={{ width: "100%", height: "100%", transformOrigin: "center" }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        ) : (
          <div
            ref={imgRef}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
            }}
          >
            <span
              style={{
                fontSize: "9px",
                fontWeight: 800,
                color: "#dc2626",
                border: "1.5px solid #dc2626",
                borderRadius: "4px",
                padding: "2px 5px",
                letterSpacing: "0.06em",
                transform: "rotate(-8deg)",
                display: "inline-block",
                lineHeight: 1.3,
                textAlign: "center",
              }}
            >
              {item.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {item.category && (
          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              color: catColor,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "4px",
            }}
          >
            {item.category}
          </span>
        )}
        <p
          style={{
            fontWeight: 700,
            fontSize: "13.5px",
            color: "#0f1f3d",
            margin: 0,
            lineHeight: 1.45,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {item.title}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            marginTop: "5px",
          }}
        >
          <Calendar size={11} color="#9ca3af" />
          <span
            style={{ fontSize: "11.5px", color: "#9ca3af", fontWeight: 500 }}
          >
            {item.date}
          </span>
        </div>
      </div>

      {/* Arrow */}
      <span
        ref={arrowRef}
        style={{
          flexShrink: 0,
          opacity: 0,
          color: "#1a3a5c",
          display: "flex",
          alignItems: "center",
        }}
      >
        <ArrowRight size={16} />
      </span>
    </a>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function NewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const playBtnRef = useRef<HTMLButtonElement>(null);
  const headingLeftRef = useRef<HTMLHeadingElement>(null);
  const headingRightRef = useRef<HTMLHeadingElement>(null);
  const [isHoveringPlay, setIsHoveringPlay] = useState<boolean>(false);

  // Scroll-triggered entrance animations
  useGSAP(
    () => {
      // Headings
      gsap.fromTo(
        [headingLeftRef.current, headingRightRef.current],
        { opacity: 0, y: -20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
        }
      );

      // Video block slides in from left
      gsap.fromTo(
        videoWrapRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      // News cards stagger in from right
      gsap.to(".news-card", {
        opacity: 1,
        x: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
      });

      // Pulse ring on play button
      gsap.to(".play-ring", {
        scale: 1.55,
        opacity: 0,
        duration: 1.6,
        repeat: -1,
        ease: "power1.out",
      });
    },
    { scope: sectionRef }
  );

  // Play button hover
  const handlePlayEnter = () => {
    setIsHoveringPlay(true);
    gsap.to(playBtnRef.current, {
      scale: 1.12,
      duration: 0.22,
      ease: "power2.out",
    });
  };
  const handlePlayLeave = () => {
    setIsHoveringPlay(false);
    gsap.to(playBtnRef.current, {
      scale: 1,
      duration: 0.25,
      ease: "power2.inOut",
    });
  };

  return (
    <section
      ref={sectionRef}
      style={{
        background: "linear-gradient(160deg, #f8fafc 0%, #f0f4f8 100%)",
        padding: "120px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blob */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-80px",
          right: "-120px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,100,200,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "48px",
          alignItems: "start",
        }}
      >
        {/* ── Left: Video ── */}
        <div ref={videoWrapRef} style={{ opacity: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: "4px",
                height: "28px",
                borderRadius: "2px",
                background: "linear-gradient(180deg, #1a3a5c, #0064c8)",
              }}
            />
            <h2
              className="font-poppins text-primary"
              ref={headingLeftRef}
              style={{
                fontSize: "clamp(1.15rem, 2.5vw, 4rem)",
                fontWeight: 800,
                margin: 0,
                letterSpacing: "-0.02em",
                opacity: 0,
              }}
            >
              Students Orientation Video
            </h2>
          </div>

          {/* Video thumbnail */}
          <div
            style={{
              position: "relative",
              borderRadius: "18px",
              overflow: "hidden",
              aspectRatio: "16/9",
              background: "#0f1f3d",
              boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
            }}
          >
            <img
              src="https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Orientation video thumbnail"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.55,
              }}
            />

            {/* Dark gradient vignette */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(10,30,60,0.55) 0%, rgba(0,0,0,0.2) 100%)",
              }}
            />

            {/* Duration chip */}
            <div
              style={{
                position: "absolute",
                bottom: "16px",
                right: "16px",
                background: "rgba(0,0,0,0.65)",
                backdropFilter: "blur(6px)",
                borderRadius: "6px",
                padding: "3px 8px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Volume2 size={11} /> 12:47
            </div>

            {/* Label chip */}
            <div
              style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                background: "rgba(0,100,200,0.8)",
                backdropFilter: "blur(6px)",
                borderRadius: "20px",
                padding: "4px 12px",
                fontSize: "11px",
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Official
            </div>

            {/* Play button */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Pulse ring */}
              <div
                className="play-ring"
                style={{
                  position: "absolute",
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.15)",
                  pointerEvents: "none",
                }}
              />
              <button
                ref={playBtnRef}
                onMouseEnter={handlePlayEnter}
                onMouseLeave={handlePlayLeave}
                aria-label="Play orientation video"
                style={{
                  width: "68px",
                  height: "68px",
                  borderRadius: "50%",
                  border: "2px solid rgba(255,255,255,0.9)",
                  background: isHoveringPlay
                    ? "rgba(255,255,255,0.25)"
                    : "rgba(0,0,0,0.35)",
                  backdropFilter: "blur(8px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  position: "relative",
                  zIndex: 1,
                  transition: "background 0.25s ease, border-color 0.25s ease",
                }}
              >
                <Play
                  size={26}
                  color="#fff"
                  fill="#fff"
                  style={{ marginLeft: "3px" }}
                />
              </button>
            </div>
          </div>

          <p
            style={{
              fontSize: "13px",
              color: "#6b7280",
              marginTop: "14px",
              lineHeight: 1.65,
            }}
          >
            Watch the official Yabatech students&apos; orientation video — learn what
            you need to know before the semester begins.
          </p>
        </div>

        {/* ── Right: News ── */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "4px",
                  height: "28px",
                  borderRadius: "2px",
                  background: "linear-gradient(180deg, #00c46a, #059669)",
                }}
              />
              <h2
                ref={headingRightRef}
                style={{
                  fontSize: "clamp(1.15rem, 2.5vw, 1.55rem)",
                  fontWeight: 800,
                  color: "#0f1f3d",
                  margin: 0,
                  letterSpacing: "-0.02em",
                  opacity: 0,
                }}
              >
                News &amp; Events
              </h2>
            </div>
            <a
              href="#"
              style={{
                fontSize: "12.5px",
                fontWeight: 700,
                color: "#1a3a5c",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
              }}
            >
              View all <ArrowRight size={13} />
            </a>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {newsItems.map((item, i) => (
              <NewsCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
