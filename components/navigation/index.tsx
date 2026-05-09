"use client";
import { useState, useRef } from "react";
import {
  Menu,
  X,
  Search,
  Info,
  Building2,
  FileText,
  Award,
  Users,
  GraduationCap,
  LayoutGrid,
  CreditCard,
  
  BadgeCheck,
  BarChart3,
  Phone,
} from "lucide-react";
import Image from "next/image";

const navItems = [
  "About",
  "Administration",
  "Admissions",
  "TETFund",
  "Students",
  "Academics",
  "Units",
  "Payment",
  "Library",
  "Enterprise",
  "Alumni",
  "Staff",
  "Contact",
];

const drawerItems = [
  { label: "About", Icon: Info },
  { label: "Administration", Icon: Building2 },
  { label: "Admissions", Icon: FileText },
  { label: "TETFund", Icon: Award },
  { label: "Students", Icon: Users },
  { label: "Academics", Icon: GraduationCap },
  { label: "Units", Icon: LayoutGrid },
  { label: "Payment", Icon: CreditCard },
  { label: "Staff", Icon: BadgeCheck },
  { label: "Financials", Icon: BarChart3 },
  { label: "Contact", Icon: Phone },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  // useEffect(() => {
  //   if (searchOpen) searchRef.current?.focus();
  // }, [searchOpen]);

  return (
    <div className="sticky top-0 z-50 font-poppins">
      {/* ── Main navbar ── */}
      <nav className=" bg-primary">
        <div className="max-w-screen-xl mx-auto px-5 flex items-center h-[60px] gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 flex-shrink-0">
            <Image
              width={150}
              height={100}
              src={
                "https://res.cloudinary.com/dk5mfu099/image/upload/v1778317608/logss_ej4x3y.png"
              }
              alt="logo"
            />
          </a>

          {/* Desktop nav links */}
          <ul className="hidden xl:flex items-center flex-1 gap-0.5 overflow-hidden list-none">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="block px-2.5 py-1.5 text-[12px] md:text-sm font-medium text-white/90 rounded-md
                             hover:bg-white/9 hover:text-amber-400 transition-all whitespace-nowrap
                             tracking-[0.01em]"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            {/* Search button */}
            <button
              onClick={() => setSearchOpen((p) => !p)}
              className="hidden sm:flex w-[34px] h-[34px] rounded-lg items-center justify-center
                         bg-white/7 border border-white/10
                         text-white/70 hover:bg-amber-400/15 hover:text-amber-400
                         hover:border-amber-400/30 transition-all"
              aria-label="Search"
            >
              <Search size={15} />
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen((p) => !p)}
              className="xl:hidden flex w-[34px] h-[34px] rounded-lg items-center justify-center
                         bg-white/7 border border-white/10
                         text-white/80 hover:bg-white/12 transition-all"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="bg-[#0a2240] border-t border-white/[0.06] px-5">
            <div className="max-w-screen-xl mx-auto flex items-center gap-3 py-2.5">
              <Search size={15} className="text-white/40 flex-shrink-0" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search programmes, departments, staff…"
                className="flex-1 bg-transparent border-none outline-none text-[13px]
                           text-white placeholder-white/30 font-sans"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-white/40 hover:text-amber-400 transition-colors"
                aria-label="Close search"
              >
                <X size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Accent line */}
        <div
          className="h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, #f0b429 30%, #1D9E75 70%, transparent)",
          }}
        />
      </nav>

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <div className="xl:hidden bg-primary px-4 pb-4 border-t border-white/[0.05]">
          <ul className="flex flex-col gap-1 text-sm font-medium">
            {drawerItems.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  className="block py-2 border-b border-white/[0.07] text-white/70 hover:text-amber-400 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
