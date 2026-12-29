'use client';

import Link from 'next/link';
import {
  Briefcase,
  Download,
  FileCode2,
  Home,
  Layers,
  MessageCircle,
  Sparkles,
  User,
} from 'lucide-react';
import { portfolioData } from '@/lib/data';

interface HomeDockProps {
  activeSection: string;
  activeView: string | null;
  onNavigateSection: (sectionId: string) => void;
  onScrollTop: () => void;
  onOpenChat: () => void;
  onOpenContact: () => void;
}

export function HomeFloatingDock({
  activeSection,
  activeView,
  onNavigateSection,
  onScrollTop,
  onOpenChat,
  onOpenContact,
}: HomeDockProps) {
  const iconBtnClass = (isActive: boolean) =>
    `relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
      isActive
        ? 'bg-white/10 text-cyan-300'
        : 'text-zinc-400 hover:text-white hover:bg-white/10'
    }`;

  return (
    <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Quick navigation"
        className="pointer-events-auto inline-flex items-center gap-1 sm:gap-1.5 px-2 py-2 rounded-full bg-zinc-950/90 backdrop-blur-xl border border-white/15 ring-1 ring-inset ring-white/5 shadow-[0_18px_50px_rgba(0,0,0,0.85)]"
      >
        <button
          id="dock-home-btn"
          type="button"
          onClick={onScrollTop}
          className={iconBtnClass(activeSection === 'top' && !activeView)}
          aria-label="Home (scroll to top)"
          title="Home"
        >
          <Home size={17} />
        </button>

        <button
          id="dock-experience-btn"
          type="button"
          onClick={() => onNavigateSection('experience')}
          className={iconBtnClass(activeSection === 'experience' && !activeView)}
          aria-label="Jump to Experience"
          title="Experience"
        >
          <Briefcase size={17} />
        </button>

        <button
          id="dock-work-btn"
          type="button"
          onClick={() => onNavigateSection('work')}
          className={iconBtnClass(
            (activeSection === 'products' || activeSection === 'work') && !activeView
          )}
          aria-label="Jump to Projects & Case Studies"
          title="Projects"
        >
          <Layers size={17} />
        </button>

        <Link
          id="dock-about-link"
          href="/about"
          className={iconBtnClass(false)}
          aria-label="About Umar Naqvi"
          title="About"
        >
          <User size={17} />
        </Link>

        <div className="w-px h-5 bg-white/15 mx-1" aria-hidden="true" />

        <button
          id="dock-ai-twin-btn"
          type="button"
          onClick={onOpenChat}
          className={`inline-flex items-center gap-1.5 h-9 sm:h-10 px-3.5 sm:px-4 rounded-full text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
            activeView === 'chat'
              ? 'bg-white text-zinc-950 shadow-md'
              : 'bg-cyan-400 text-zinc-950 hover:bg-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.28)]'
          }`}
          aria-label="Ask Umar Naqvi AI Twin"
          title="Ask AI Twin"
        >
          <Sparkles size={14} />
          <span className="whitespace-nowrap">AI Twin</span>
        </button>

        <button
          id="dock-contact-btn"
          type="button"
          onClick={onOpenContact}
          className={iconBtnClass(activeView === 'contact')}
          aria-label="Contact Umar Naqvi"
          title="Contact"
        >
          <MessageCircle size={17} />
        </button>
      </nav>
    </div>
  );
}

interface SubpageDockProps {
  current: 'about' | 'billflow';
}

export function SubpageFloatingDock({ current }: SubpageDockProps) {
  const itemClass = (isActive: boolean) =>
    `inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
      isActive
        ? 'bg-cyan-400 text-zinc-950 font-semibold'
        : 'text-zinc-300 hover:text-white hover:bg-white/10'
    }`;

  return (
    <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Site navigation"
        className="pointer-events-auto inline-flex items-center gap-1 px-2 py-2 rounded-full bg-zinc-950/90 backdrop-blur-xl border border-white/15 ring-1 ring-inset ring-white/5 shadow-[0_18px_50px_rgba(0,0,0,0.85)]"
      >
        <Link href="/" className={itemClass(false)} aria-label="Home">
          <Home size={14} />
          <span className="hidden sm:inline">Home</span>
        </Link>

        <Link href="/about" className={itemClass(current === 'about')} aria-label="About">
          <User size={14} />
          <span>About</span>
        </Link>

        <Link
          href="/billflow-technical"
          className={itemClass(current === 'billflow')}
          aria-label="BillFlow Deep Dive"
        >
          <FileCode2 size={14} />
          <span>BillFlow</span>
        </Link>

        <div className="w-px h-5 bg-white/15 mx-1" aria-hidden="true" />

        <a
          href={portfolioData.profile.resumeUrl}
          download={portfolioData.profile.resumeFileName}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
          aria-label="Download Resume"
          title="Download Resume"
        >
          <Download size={14} />
          <span className="hidden sm:inline">Resume</span>
        </a>

        <a
          href={portfolioData.profile.contact.socials.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-emerald-400 hover:bg-emerald-500/15 transition-colors"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <MessageCircle size={16} />
        </a>
      </nav>
    </div>
  );
}
