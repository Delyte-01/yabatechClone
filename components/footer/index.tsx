"use client";
import { useState, useRef } from "react";
import { Phone, Mail, Send, MapPin, ExternalLink } from "lucide-react";
import { FaFacebook, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavLink {
  label: string;
  href: string;
}

interface GalleryImage {
  src: string;
  alt: string;
}

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const quickLinks: NavLink[] = [
  { label: "Apply to Yabatech", href: "#" },
  { label: "Students Portal", href: "#" },
  { label: "Yabatech Radio", href: "#" },
  { label: "FSDC", href: "#" },
  { label: "Staff Directory", href: "#" },
  { label: "Principal Officers", href: "#" },
  { label: "Transcript Application", href: "#" },
  { label: "Alumni Network", href: "#" },
  { label: "Inaugural Lecture", href: "#" },
  { label: "News & Events", href: "#" },
  { label: "Contact Us", href: "#" },
];

const galleryImages: GalleryImage[] = [
  {
    src: "https://res.cloudinary.com/dk5mfu099/image/upload/v1778327584/art1_ailygy.jpg",
    alt: "Campus life",
  },
  {
    src: "https://res.cloudinary.com/dk5mfu099/image/upload/v1778327604/art2_bklrqy.jpg",
    alt: "Students at work",
  },
  {
    src: "https://res.cloudinary.com/dk5mfu099/image/upload/v1778327619/art4_fggxfz.jpg",
    alt: "Faculty",
  },
  {
    src: "https://res.cloudinary.com/dk5mfu099/image/upload/v1778327623/art5_w9n8cz.jpg",
    alt: "Campus event",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

interface SocialButtonProps {
  link: SocialLink;
}

function SocialButton({ link }: SocialButtonProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);

  const handleMouseEnter = () => {
    gsap.to(btnRef.current, {
      y: -3,
      scale: 1.12,
      duration: 0.22,
      ease: "power2.out",
    });
  };
  const handleMouseLeave = () => {
    gsap.to(btnRef.current, {
      y: 0,
      scale: 1,
      duration: 0.25,
      ease: "power2.inOut",
    });
  };

  return (
    <a
      ref={btnRef}
      href={link.href}
      aria-label={link.label}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        width: "38px",
        height: "38px",
        borderRadius: "10px",
        border: "1px solid rgba(255,255,255,0.15)",
        background: "rgba(255,255,255,0.06)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#a8e6c0",
        textDecoration: "none",
        flexShrink: 0,
        cursor: "pointer",
      }}
    >
      {link.icon}
    </a>
  );
}

interface GalleryThumbProps {
  image: GalleryImage;
  index: number;
}

function GalleryThumb({ image }: GalleryThumbProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    gsap.to(imgRef.current, { scale: 1.12, duration: 0.4, ease: "power2.out" });
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.25 });
  };
  const handleMouseLeave = () => {
    gsap.to(imgRef.current, { scale: 1, duration: 0.35, ease: "power2.inOut" });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.25 });
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        borderRadius: "10px",
        overflow: "hidden",
        height: "90px",
        cursor: "pointer",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Image
        width={200}
        height={200}
        ref={imgRef}
        src={image.src}
        alt={image.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      <div
        ref={overlayRef}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0, 180, 100, 0.45)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
        }}
      >
        <ExternalLink size={18} color="#fff" />
      </div>
    </div>
  );
}

// ─── Main Footer ──────────────────────────────────────────────────────────────

export default function Footer() {
  const [email, setEmail] = useState<string>("");
  const [subscribed, setSubscribed] = useState<boolean>(false);
  const footerRef = useRef<HTMLElement>(null);


  const socialLinks: SocialLink[] = [
    { icon: <FaFacebook size={15} />, href: "#", label: "Facebook" },
    { icon: <FaTwitter size={15} />, href: "#", label: "Twitter" },
    { icon: <FaLinkedin size={15} />, href: "#", label: "LinkedIn" },
    { icon: <FaYoutube size={15} />, href: "#", label: "YouTube" },
  ];

  useGSAP(
    () => {
      const cols =
        footerRef.current?.querySelectorAll<HTMLElement>(".footer-col");
      if (!cols) return;
      gsap.fromTo(
        cols,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 88%",
          },
        }
      );
    },
    { scope: footerRef }
  );

  const handleSubscribe = () => {
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };



  return (
    <footer
      ref={footerRef}
      style={{
        background:
          "linear-gradient(160deg, #0a1f12 0%, #0d2b18 50%, #0a1c10 100%)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative top border */}
      <div
        style={{
          height: "3px",
          background:
            "linear-gradient(90deg, transparent, #00c46a, #a8e6c0, #00c46a, transparent)",
        }}
      />

      {/* Subtle background pattern */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(0,196,106,0.06) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(0,196,106,0.04) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      {/* Main grid */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "60px 24px 48px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "40px 48px",
          position: "relative",
        }}
      >
        {/* ── Column 1: Brand ── */}
        <div className="footer-col" style={{ opacity: 0 }}>
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <Image
              width={250}
              height={100}
              src={
                "https://res.cloudinary.com/dk5mfu099/image/upload/v1778317608/logss_ej4x3y.png"
              }
              alt="logo"
            />
          </div>

          <p
            style={{
              fontSize: "13.5px",
              color: "#8dbfa0",
              lineHeight: 1.75,
              marginBottom: "24px",
            }}
          >
            The College which took off with academic programmes in Arts,
            Engineering and Management has expanded in leaps and bounds —
            presently housing 8 Schools and hundreds of programmes.{" "}
            <a
              href="#"
              style={{
                color: "#00c46a",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Read more →
            </a>
          </p>

          {/* Address */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "8px",
              marginBottom: "20px",
              color: "#7aaa8f",
              fontSize: "13px",
            }}
          >
            <MapPin
              size={14}
              style={{ marginTop: "2px", flexShrink: 0, color: "#00c46a" }}
            />
            <span>Herbert Macaulay Way, Yaba, Lagos State, Nigeria</span>
          </div>

          {/* Socials */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {socialLinks.map((link) => (
              <SocialButton key={link.label} link={link} />
            ))}
          </div>
        </div>

        {/* ── Column 2: Quick Links ── */}
        <div className="footer-col" style={{ opacity: 0 }}>
          <h3
            style={{
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#00c46a",
              marginBottom: "20px",
              paddingBottom: "12px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            Quick Links
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  style={{
                    fontSize: "13.5px",
                    color: "#8dbfa0",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "color 0.2s ease, gap 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.color = "#fff";
                    el.style.gap = "12px";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.color = "#8dbfa0";
                    el.style.gap = "8px";
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "#00c46a",
                      flexShrink: 0,
                      display: "inline-block",
                    }}
                  />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Column 3: Contact + Newsletter ── */}
        <div className="footer-col" style={{ opacity: 0 }}>
          <h3
            style={{
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#00c46a",
              marginBottom: "20px",
              paddingBottom: "12px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            Contact
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              marginBottom: "32px",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  background: "rgba(0,196,106,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Phone size={14} color="#00c46a" />
              </div>
              <div>
                <p
                  style={{
                    fontSize: "11px",
                    color: "#6bbf90",
                    margin: "0 0 2px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Phone
                </p>
                <p style={{ fontSize: "13.5px", color: "#d0ead9", margin: 0 }}>
                  +234-7037431055
                </p>
              </div>
            </div>

            <div
              style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  background: "rgba(0,196,106,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Mail size={14} color="#00c46a" />
              </div>
              <div>
                <p
                  style={{
                    fontSize: "11px",
                    color: "#6bbf90",
                    margin: "0 0 2px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Email
                </p>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#d0ead9",
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  registrar@yabatech.edu.ng
                  <br />
                  records@yabatech.edu.ng
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <h3
            style={{
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#00c46a",
              marginBottom: "12px",
            }}
          >
            Newsletter
          </h3>
          <p
            style={{
              fontSize: "12.5px",
              color: "#7aaa8f",
              marginBottom: "14px",
              lineHeight: 1.6,
            }}
          >
            Stay updated with the latest news and announcements from Yabatech.
          </p>

          {subscribed ? (
            <div
              style={{
                background: "rgba(0,196,106,0.15)",
                border: "1px solid rgba(0,196,106,0.35)",
                borderRadius: "10px",
                padding: "12px 16px",
                fontSize: "13px",
                color: "#a8e6c0",
                textAlign: "center",
              }}
            >
              ✓ Subscribed! Thank you.
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                gap: 0,
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "10px",
                overflow: "hidden",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                placeholder="Your email address"
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: "11px 14px",
                  fontSize: "13px",
                  color: "#fff",
                  minWidth: 0,
                }}
              />
              <button
                onClick={handleSubscribe}
                style={{
                  background: "#00c46a",
                  border: "none",
                  padding: "0 16px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.background =
                    "#00a857")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.background =
                    "#00c46a")
                }
                aria-label="Subscribe"
              >
                <Send size={15} color="#fff" />
              </button>
            </div>
          )}
        </div>

        {/* ── Column 4: Gallery ── */}
        <div className="footer-col" style={{ opacity: 0 }}>
          <h3
            style={{
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#00c46a",
              marginBottom: "20px",
              paddingBottom: "12px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            Gallery
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
            }}
          >
            {galleryImages.map((img, i) => (
              <GalleryThumb key={i} image={img} index={i} />
            ))}
          </div>
          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              marginTop: "16px",
              fontSize: "12.5px",
              color: "#00c46a",
              textDecoration: "none",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            View full gallery <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* ── Divider ── */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        <div style={{ height: "1px", background: "rgba(255,255,255,0.07)" }} />
      </div>

      {/* ── Bottom bar ── */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <p
          style={{
            fontSize: "12px",
            color: "#5a9470",
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          <span>©{new Date().getFullYear()}</span> Yaba College of Technology —
          Centre For Information Technology &amp; Management. All Rights
          Reserved.{" "}
          <span style={{ color: "#00c46a", fontWeight: 600 }}>
            Designed by Delyte Tech
          </span>
        </p>
      </div>
    </footer>
  );
}
