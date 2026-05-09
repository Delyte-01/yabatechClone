import {
  Phone,
  Mail,
  BookOpen,
  Newspaper,
  PenLine,
  // MailForward,
} from "lucide-react";

export default function TopBar() {
  return (
    <nav className="bg-white border-b border-white/5 font-inter hidden md:block">
      {/* ── Main row ── */}
      <div className="max-w-screen-xl mx-auto px-5 flex items-stretch justify-between min-h-[40px]">
        {/* Left — contact info */}
        <div className="flex items-stretch text-primary">
          <a
            href="#"
            className="tb-item flex items-center gap-1.5 px-3.5 h-10 text-sm border-r border-white/[0.07] hover:bg-white/5 hover:text-amber-400 transition-all whitespace-nowrap"
          >
            <Phone size={12} className="text-amber-400 shrink-0" />
            <span>+234-703-743-1055</span>
          </a>
          <a
            href="#"
            className="hidden sm:flex items-center gap-1.5 px-3.5 h-10 text-sm border-r border-white/[0.07] hover:bg-white/5 hover:text-amber-400 transition-all whitespace-nowrap"
          >
            <Mail size={12} className="text-amber-400 shrink-0" />
            <span>registrar@yabatech.edu.ng</span>
          </a>
          <a
            href="#"
            className="hidden md:flex items-center gap-1.5 px-3.5 h-10 text-sm border-r border-white/[0.07] hover:bg-white/5 hover:text-amber-400 transition-all whitespace-nowrap"
          >
            {/* <MailForward size={12} className="text-amber-400 shrink-0" /> */}
            <span>records@yabatech.edu.ng</span>
          </a>
        </div>

        {/* Right — nav links + CTA */}
        <div className="flex items-center">
          <a
            href="#"
            className="hidden md:flex items-center gap-1.5 px-3.5 h-10 text-sm  border-r border-white/[0.07] hover:bg-white/5 hover:text-amber-400 transition-all whitespace-nowrap"
          >
            <BookOpen size={12} className="text-amber-400 shrink-0" />
            <span>e-Journal</span>
          </a>
          <a
            href="#"
            className="hidden md:flex items-center gap-1.5 px-3.5 h-10 text-sm  border-r border-white/[0.07] hover:bg-white/5 hover:text-amber-400 transition-all whitespace-nowrap"
          >
            <Newspaper size={12} className="text-amber-400 shrink-0" />
            <span>News</span>
          </a>
          <a
            href="#"
            className="hidden md:flex items-center gap-1.5 px-3.5 h-10 text-sm  border-r border-white/[0.07] hover:bg-white/5 hover:text-amber-400 transition-all whitespace-nowrap"
          >
            <PenLine size={12} className="text-amber-400 shrink-0" />
            <span>CODFEL</span>
          </a>

          {/* UTME CTA button */}
          <a
            href="#"
            className="hidden sm:flex items-center gap-2 ml-3 my-auto px-3.5 h-7 bg-amber-400 hover:bg-amber-500 text-[#0a2240] text-[10.5px] font-bold rounded tracking-widest uppercase transition-colors whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0a2240] animate-pulse shrink-0" />
            Post UTME Screening 2024/25
          </a>
        </div>
      </div>

      {/* ── Mobile scrollable second row ── */}
      <div className="sm:hidden bg-[#061829] border-t border-white/[0.05] overflow-x-auto scrollbar-hide">
        <div className="flex items-center min-w-max px-3">
          <a
            href="#"
            className="flex items-center gap-1.5 px-3 py-2 text-[11px] text-white/65 border-r border-white/[0.07] hover:text-amber-400 transition-colors whitespace-nowrap"
          >
            <Mail size={11} className="text-amber-400 shrink-0" />
            <span>registrar@yabatech.edu.ng</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 px-3 py-2 text-[11px] text-white/65 border-r border-white/[0.07] hover:text-amber-400 transition-colors whitespace-nowrap"
          >
            <BookOpen size={11} className="text-amber-400 shrink-0" />
            <span>e-Journal</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 px-3 py-2 text-[11px] text-white/65 border-r border-white/[0.07] hover:text-amber-400 transition-colors whitespace-nowrap"
          >
            <Newspaper size={11} className="text-amber-400 shrink-0" />
            <span>News</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 px-3 py-2 text-[11px] text-white/65 border-r border-white/[0.07] hover:text-amber-400 transition-colors whitespace-nowrap"
          >
            <PenLine size={11} className="text-amber-400 shrink-0" />
            <span>CODFEL</span>
          </a>

          {/* Mobile UTME CTA button */}
          <a
            href="#"
            className="flex items-center gap-1.5 mx-2.5 my-1 px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-[#0a2240] text-[10px] font-bold rounded tracking-widest uppercase transition-colors whitespace-nowrap shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0a2240] animate-pulse shrink-0" />
            Post UTME 2024/25
          </a>
        </div>
      </div>
    </nav>
  );
}
