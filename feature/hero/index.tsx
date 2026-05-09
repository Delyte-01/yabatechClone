"use client";
import {
  useState,
  useEffect,
  useCallback,
  useRef,
  SetStateAction,
} from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, ArrowRight, Volume2 } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(useGSAP);

const slides = [
  {
    image:
      "https://res.cloudinary.com/dk5mfu099/image/upload/v1778317708/693aeeb85006f_gvlevd.jpg",
    tag: "Federal Government",
    title:
      "FG Considers Transformation of Yabatech to Yaba Technical & Vocational University",
    excerpt:
      "Federal Government is weighing recommendations to upgrade Yaba College of Technology into a full Technical and Vocational University, as 960,000 trainees enrol for the Vocational Enterprise Institute.",
    cta: "Read Full Story",
    stat: "960K",
    statLabel: "Trainees Enrolled",
  },
  {
    image:
      "https://res.cloudinary.com/dk5mfu099/image/upload/v1778317635/693bd50cdf973_tad2uh.jpg",
    tag: "Anniversary",
    title: "Yabatech Celebrates 70 Years of Academic Excellence and Innovation",
    excerpt:
      "Seven decades of producing world-class graduates who have shaped Nigeria's technological landscape and driven progress across every sector of the economy.",
    cta: "Explore Our History",
    stat: "70",
    statLabel: "Years of Excellence",
  },
  {
    image:
      "https://res.cloudinary.com/dk5mfu099/image/upload/v1778317645/693aed36bd086_jvgjyw.jpg",
    tag: "Academics",
    title: "New Academic Programmes Launched to Meet Industry Demands",
    excerpt:
      "The College launches cutting-edge programmes designed to equip graduates with the skills needed to thrive in the rapidly evolving modern workforce and global economy.",
    cta: "View Programmes",
    stat: "12+",
    statLabel: "New Programmes",
  },
];

gsap.registerPlugin(useGSAP);

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [, setDirection] = useState(1);

  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const tagRef = useRef(null);
  const titleRef = useRef(null);
  const excerptRef = useRef(null);
  const ctaRef = useRef(null);
  const statRef = useRef(null);
  const progressRef = useRef(null);
  const intervalRef = useRef<number | null>(null);
  const overlayRef = useRef(null);

  /* ── Animate content in on slide change ── */
  const animateIn = useCallback(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      overlayRef.current,
      { opacity: 0.3 },
      { opacity: 1, duration: 0.9, ease: "power2.out" }
    )
      .fromTo(
        tagRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(
        titleRef.current,
        { y: 48, opacity: 0, clipPath: "inset(100% 0 0 0)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0 0 0)",
          duration: 0.75,
          ease: "power4.out",
        },
        "-=0.4"
      )
      .fromTo(
        excerptRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.45"
      )
      .fromTo(
        [ctaRef.current, statRef.current],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.1 },
        "-=0.4"
      );
  }, []);

  /* ── Progress bar reset + restart ── */
  const resetProgress = useCallback(() => {
    if (!progressRef.current) return;
    gsap.killTweensOf(progressRef.current);
    gsap.set(progressRef.current, {
      scaleX: 0,
      transformOrigin: "left center",
    });
    gsap.to(progressRef.current, {
      scaleX: 1,
      duration: 6,
      ease: "none",
    });
  }, []);

  /* ── Go to slide ── */
  const goTo = useCallback(
    (index: SetStateAction<number>, dir = 1) => {
      if (animating) return;
      setAnimating(true);
      setDirection(dir);

      gsap.to(contentRef.current, {
        y: dir > 0 ? -30 : 30,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          setCurrent(index);
          gsap.set(contentRef.current, { y: dir > 0 ? 40 : -40, opacity: 0 });
          gsap.to(contentRef.current, {
            y: 0,
            opacity: 1,
            duration: 0.01,
            onComplete: () => {
              animateIn();
              resetProgress();
              setAnimating(false);
            },
          });
        },
      });
    },
    [animating, animateIn, resetProgress]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, -1);
  }, [current, goTo]);

  useEffect(() => {
    intervalRef.current = window.setInterval(next, 6000);

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [next]);

  /* ── Initial mount animation ── */
  useGSAP(
    () => {
      animateIn();
      resetProgress();
    },
    { scope: containerRef }
  );

  const slide = slides[current];

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[#040d1a] font-inter"
      style={{ minHeight: "660px" }}
    >
      {/* ── Attention bar ── */}
      <div className="relative z-30 bg-[#0a2240] border-b border-amber-400/20">
        <div className="max-w-screen-xl mx-auto px-5 py-2 flex items-center gap-3">
          <span className="flex items-center gap-1.5 bg-amber-400 text-[#0a2240] text-[10px] font-black px-2.5 py-1 rounded tracking-widest uppercase flex-shrink-0">
            <Volume2 size={10} />
            Notice
          </span>
          <div className="overflow-hidden flex-1">
            <p className="text-white/70 text-[12px] font-medium whitespace-nowrap animate-marquee">
              ATTENTION: Post UTME Screening 2024/25 is ongoing. Visit the
              admissions portal to complete your registration.
              &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; New academic session begins
              September 2025. Check the academic calendar for details.
            </p>
          </div>
        </div>
      </div>

      {/* ── Slides ── */}
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: i === current ? 1 : 0,
            zIndex: i === current ? 1 : 0,
            pointerEvents: i === current ? "auto" : "none",
          }}
        >
          <Image
            src={s.image}
            width={600}
            height={500}
            alt={s.title}
            className="w-full h-full object-cover"
            style={{ minHeight: "560px" }}
          />
        </div>
      ))}

      {/* ── Layered overlays ── */}
      <div ref={overlayRef} className="absolute inset-0 z-10">
        {/* deep navy gradient from left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#040d1a]/95 via-[#040d1a]/75 to-[#040d1a]/30" />
        {/* bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040d1a]/80 via-transparent to-transparent" />
        {/* amber accent wash */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-[#1D9E75] to-transparent" />
      </div>

      {/* ── Decorative grid lines ── */}
      <div
        className="absolute inset-0 z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Main content ── */}
      <div
        className="relative z-20 max-w-screen-xl mx-auto px-5 sm:px-8 flex flex-col justify-center"
        style={{
          minHeight: "500px",
          paddingTop: "3rem",
          paddingBottom: "5rem",
        }}
      >
        <div ref={contentRef} className="max-w-3xl">
          {/* Tag */}
          <div ref={tagRef} className="inline-flex items-center gap-2 mb-5">
            <span className="h-px w-8 bg-amber-400" />
            <span className="text-amber-400 text-[11px] font-bold tracking-[0.18em] uppercase">
              {slide.tag}
            </span>
          </div>

          {/* Title */}
          <h1
            ref={titleRef}
            className="text-white font-black  leading-[1.12] mb-5 font-poppins"
            style={{
              fontSize: "clamp(1.6rem, 4vw, 3rem)",
              // fontFamily: "'Playfair Display', Georgia, serif",
              textShadow: "0 2px 30px rgba(0,0,0,0.5)",
            }}
          >
            {slide.title}
          </h1>

          {/* Excerpt */}
          <p
            ref={excerptRef}
            className="text-white/65 leading-relaxed mb-8"
            style={{
              fontSize: "clamp(0.875rem, 1.5vw, 1.05rem)",
              maxWidth: "560px",
            }}
          >
            {slide.excerpt}
          </p>

          {/* CTA + Stat */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              ref={ctaRef}
              href="#"
              className="group inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500
                         text-[#040d1a] font-bold text-sm px-6 py-3 rounded-lg
                         transition-all duration-200 tracking-wide"
            >
              {slide.cta}
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <div
              ref={statRef}
              className="flex items-center gap-3 pl-4 border-l border-white/15"
            >
              <span
                className="text-secondary font-black leading-none"
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                {slide.stat}
              </span>
              <span className="text-white/50 text-[12px] font-medium leading-tight max-w-[80px]">
                {slide.statLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Slide counter + controls ── */}
      <div
        className="absolute bottom-6 left-0 right-0 z-20 max-w-screen-xl mx-auto px-5 sm:px-8
                      flex items-end justify-between"
      >
        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? 1 : -1)}
              aria-label={`Go to slide ${i + 1}`}
              className="relative overflow-hidden rounded-full transition-all duration-300"
              style={{
                width: i === current ? "32px" : "8px",
                height: "8px",
                background: i === current ? "#f0b429" : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>

        {/* Slide number */}
        <div className="hidden sm:flex items-center gap-3">
          <span className="text-white/30 text-xs font-mono tracking-widest">
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>

          {/* Arrow controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5
                         hover:bg-amber-400 hover:border-amber-400
                         text-white hover:text-[#040d1a]
                         flex items-center justify-center
                         transition-all duration-200"
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5
                         hover:bg-amber-400 hover:border-amber-400
                         text-white hover:text-[#040d1a]
                         flex items-center justify-center
                         transition-all duration-200"
              aria-label="Next slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile arrow controls ── */}
      <button
        onClick={prev}
        className="sm:hidden absolute left-3 top-1/2 -translate-y-1/2 z-20
                   w-9 h-9 rounded-lg bg-black/40 border border-white/10
                   text-white flex items-center justify-center"
        aria-label="Previous slide"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={next}
        className="sm:hidden absolute right-3 top-1/2 -translate-y-1/2 z-20
                   w-9 h-9 rounded-lg bg-black/40 border border-white/10
                   text-white flex items-center justify-center"
        aria-label="Next slide"
      >
        <ChevronRight size={18} />
      </button>

      {/* ── Progress bar ── */}
      {/* ── Progress bar ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-30">
        <div
          ref={progressRef}
          className="h-full bg-amber-400"
          style={{ transformOrigin: "left center", transform: "scaleX(0)" }}
        />
      </div>

     
    </section>
  );
}
