"use client";
import { Link2, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";

interface CardProps {
  image: string;
  subtitle: string;
  title: string;
  name: string;
  description: string;
  links: string[];
  accent: string;
  overlay?: boolean;
}
const cards: CardProps[] = [
  {
    image:
      "https://res.cloudinary.com/dk5mfu099/image/upload/v1778318582/Registrar_vnr2ad.jpg",
    subtitle: "Registrar Yabatech",
    title: "STAFF",
    name: "Mrs. Henrietta Badejo",
    description:
      "Learn more about Staff of the College, qualifications and research areas.",
    links: [],
    accent: "#1a3a5c",
  },
  {
    image:
      "https://res.cloudinary.com/dk5mfu099/image/upload/v1778318597/stud_boa8js.jpg",
    subtitle: "",
    title: "STUDENTS",
    name: "",
    description:
      "Learn more about Application, Registration, Payments and many more.",
    links: ["Portal", "Downloads", "Transcript Guidelines"],
    accent: "#0f4c2a",
  },
  {
    image:
      "https://res.cloudinary.com/dk5mfu099/image/upload/v1778318611/notic_k2w0ui.jpg",
    subtitle: "",
    title: "Notice board",
    name: "",
    description:
      "For deadlines and other information that are considered very important and require urgent attention.",
    links: [],
    overlay: true,
    accent: "#4a1a00",
  },
  {
    image:
      "https://res.cloudinary.com/dk5mfu099/image/upload/v1778318621/rec_rrub4l.png",
    subtitle: "Rector Yabatech",
    title: "RECTOR",
    name: "Dr. Engr. Ibraheem A.",
    description: "Click here to read the Rector's welcome message.",
    links: ["Vision and Mission", "Principal Officers"],
    accent: "#1a1a4a",
  },
];


  // Typed NavBtn component
  const NavBtn: React.FC<{
    onClick: () => void;
    disabled: boolean;
    children: React.ReactNode;
  }> = ({ onClick, disabled, children }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        border: "1.5px solid",
        borderColor: disabled ? "#d1d5db" : "#1a3a5c",
        background: disabled ? "#f9fafb" : "#1a3a5c",
        color: disabled ? "#9ca3af" : "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.2s ease",
        flexShrink: 0,
      }}
    >
      {children}
    </button>
    );
  


function Card({ card, index }: { card: CardProps; index: number }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);

  useGSAP(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 28, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        delay: index * 0.08,
        ease: "power3.out",
      }
    );
  }, []);

  const handleMouseEnter = () => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, {
      scale: 1.07,
      duration: 0.55,
      ease: "power2.out",
    });
  };
  const handleMouseLeave = () => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, { scale: 1, duration: 0.45, ease: "power2.inOut" });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="card-item"
      style={{
        background: "#fff",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 4px 24px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
        flex: "0 0 auto",
        width: "100%",
      }}
    >
      {/* Image */}
      <div
        style={{ position: "relative", height: "220px", overflow: "hidden" }}
      >
        <Image
          width={500}
          height={400}
          ref={imgRef}
          src={card.image}
          alt={card.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transformOrigin: "center",
          }}
        />
        {/* Gradient overlay always */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to top, ${card.accent}cc 0%, transparent 60%)`,
            pointerEvents: "none",
          }}
        />
        {/* Notice board overlay */}
        {card.overlay && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(180, 80, 0, 0.72)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                border: "2px solid rgba(255,255,255,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Link2 size={20} color="#fff" />
            </div>
            <p
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: "15px",
                letterSpacing: "0.02em",
                textAlign: "center",
                padding: "0 12px",
              }}
            >
              Very important message
            </p>
          </div>
        )}
        {/* Title badge on image */}
        <div
          style={{
            position: "absolute",
            bottom: "14px",
            left: "16px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.25)",
              color: "#fff",
              fontWeight: 800,
              fontSize: "11px",
              letterSpacing: "0.12em",
              padding: "4px 10px",
              borderRadius: "20px",
              textTransform: "uppercase",
            }}
          >
            {card.title}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          padding: "18px 20px 20px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        {card.name && (
          <p
            style={{
              fontWeight: 700,
              fontSize: "15px",
              color: "#1a1a2e",
              margin: 0,
              lineHeight: 1.3,
            }}
            className="font-poppins"
          >
            {card.name}
          </p>
        )}
        {card.subtitle && (
          <p
            style={{
              fontSize: "12px",
              color: "#7a8090",
              margin: 0,
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {card.subtitle}
          </p>
        )}
        <p
          style={{
            fontSize: "13.5px",
            color: "#4a5060",
            margin: 0,
            lineHeight: 1.65,
            flex: 1,
          }}
        >
          {card.description}
        </p>
        {card.links && card.links.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "6px",
              marginTop: "6px",
            }}
          >
            {card.links.map((link, j) => (
              <a
                key={j}
                href="#"
                style={{
                  fontSize: "12px",
                  color: "#2563eb",
                  textDecoration: "none",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "20px",
                  border: "1px solid #dbeafe",
                  background: "#eff6ff",
                  transition: "all 0.2s ease",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#2563eb";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.borderColor = "#2563eb";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#eff6ff";
                  e.currentTarget.style.color = "#2563eb";
                  e.currentTarget.style.borderColor = "#dbeafe";
                }}
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function FeaturedCards() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const [current, setCurrent] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartX = useRef<number>(0);
  const dragDelta = useRef<number>(0);

  const maxIndex = Math.max(0, cards.length - visibleCount);

  // Calculate visible count based on container width
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setVisibleCount(1);
      else if (w < 900) setVisibleCount(2);
      else if (w < 1200) setVisibleCount(3);
      else setVisibleCount(4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Clamp current when visibleCount changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrent((c) => Math.min(c, Math.max(0, cards.length - visibleCount)));
  }, [visibleCount]);

  // Animate heading on mount
  useGSAP(
    () => {
      if (!headingRef.current) return;
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.1 }
      );
    },
    { scope: sectionRef }
  );

  // Slide track on current change
  const slideTo = useCallback(
    (index: number) => {
      if (!trackRef.current || !sliderRef.current) return;
      const gap = 20;
      const cardWidth = trackRef.current.offsetWidth / visibleCount;
      const x = -(index * (cardWidth + gap));
      gsap.to(sliderRef.current, {
        x,
        duration: 0.5,
        ease: "power3.inOut",
      });
    },
    [visibleCount]
  );

  useEffect(() => {
    slideTo(current);
  }, [current, slideTo]);

  const goPrev = () => {
    if (current > 0) setCurrent((c) => c - 1);
  };

  const goNext = () => {
    if (current < maxIndex) setCurrent((c) => c + 1);
  };

  // Touch/drag support
  const onPointerDown = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>
  ) => {
    setIsDragging(true);
    const clientX =
      "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    dragStartX.current = clientX;
    dragDelta.current = 0;
  };

  const onPointerMove = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>
  ) => {
    if (!isDragging) return;
    const clientX =
      "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    dragDelta.current = clientX - dragStartX.current;
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragDelta.current < -50) goNext();
    else if (dragDelta.current > 50) goPrev();
    dragDelta.current = 0;
  };



  const cardGap = 20;
  const cardWidthPercent = `calc(${100 / visibleCount}% - ${
    (cardGap * (visibleCount - 1)) / visibleCount
  }px)`;

  return (
    <section
      ref={sectionRef}
      style={{
        background: "linear-gradient(135deg, #f0f4f8 0%, #e8edf5 100%)",
        padding: "120px 24px",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header row */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "32px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <h2
            ref={headingRef}
            style={{
              fontSize: "clamp(1.4rem, 3vw, 6rem)",
              fontWeight: 800,
              color: "#0f1f3d",
              margin: 0,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              maxWidth: "560px",
            }}
            className="font-poppins text-primary!"
          >
            Yabatech{" "}
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px #1a3a5c",
              }}
            >
              |
            </span>{" "}
            Cradle Of Higher Learning In Nigeria
          </h2>

          {/* Nav controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {/* Dots */}
            <div style={{ display: "flex", gap: "6px", marginRight: "8px" }}>
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  style={{
                    width: i === current ? "24px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    background: i === current ? "#1a3a5c" : "#b0bac8",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
            <NavBtn onClick={goPrev} disabled={current === 0}>
              <ChevronLeft size={18} />
            </NavBtn>
            <NavBtn onClick={goNext} disabled={current >= maxIndex}>
              <ChevronRight size={18} />
            </NavBtn>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={trackRef}
          style={{
            overflow: "hidden",
            cursor: isDragging ? "grabbing" : "grab",
          }}
          onMouseDown={onPointerDown}
          onMouseMove={onPointerMove}
          onMouseUp={onPointerUp}
          onMouseLeave={onPointerUp}
          onTouchStart={onPointerDown}
          onTouchMove={onPointerMove}
          onTouchEnd={onPointerUp}
        >
          <div
            ref={sliderRef}
            style={{
              display: "flex",
              gap: `${cardGap}px`,
              willChange: "transform",
              userSelect: "none",
            }}
          >
            {cards.map((card, i) => (
              <div
                key={i}
                style={{
                  flexShrink: 0,
                  width: cardWidthPercent,
                }}
              >
                <Card card={card} index={i}  />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
