'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useChat } from 'ai/react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  Download,
  Github,
  GraduationCap,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  User,
  X,
  Zap,
} from 'lucide-react';
import {
  AI_MODEL_CONFIG,
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '@/lib/data';
import { ProjectVisual } from '@/components/project-visual';
import { HomeFloatingDock } from '@/components/floating-dock';

function XBrandIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const FILTER_OPTIONS: Array<{ id: 'all' | ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Work' },
  { id: 'product', label: 'Product & AI' },
  { id: 'growth', label: 'Growth & Marketing' },
  { id: 'analytics', label: 'Business & Analytics' },
];

const QUICK_PROMPTS = [
  'How do you ship in 24h to 72h at LeadIcon?',
  'Tell me about BillFlow',
  'What is your Product & Growth experience?',
  'Which AI model powers this chat?',
];

export default function Home() {
  const [activeView, setActiveView] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [workFilter, setWorkFilter] = useState<'all' | ProjectCategory>('all');
  const [chatError, setChatError] = useState<string | null>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading, append } = useChat({
    api: '/api/chat',
    onResponse: () => setChatError(null),
    onFinish: () => scrollToBottom(),
    onError: (err) => setChatError(err?.message || 'Unable to reach the AI Twin right now.'),
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (activeView === 'chat') {
      scrollToBottom();
    }
  }, [messages, activeView]);

  // Keep active pill indicator synced while scrolling
  useEffect(() => {
    const sections = ['experience', 'products', 'work', 'skills'];
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 260) {
        setActiveSection('top');
        return;
      }
      const marker = y + window.innerHeight * 0.35;
      let current = 'top';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveView(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeView ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeView]);

  const navigateToSection = useCallback((sectionId: string) => {
    setActiveView(null);
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(sectionId);
      }
    });
  }, []);

  const scrollToTop = useCallback(() => {
    setActiveView(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('top');
  }, []);

  const shippedProducts = portfolioData.projects.filter((p) => p.type === 'live');
  const allCaseStudies = portfolioData.projects.filter((p) => p.type === 'case-study');
  const filteredCaseStudies =
    workFilter === 'all'
      ? allCaseStudies
      : allCaseStudies.filter((p) => p.category === workFilter);

  const selectedProject: ProjectItem | undefined = portfolioData.projects.find(
    (p) => p.id === activeView
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    setChatError(null);
    handleSubmit(e);
  };

  const askAiTwin = (prompt: string) => {
    setChatError(null);
    setActiveView('chat');
    void append({ role: 'user', content: prompt });
  };

  const categoryLabel = (category: ProjectCategory) => {
    switch (category) {
      case 'product':
        return 'Product & AI';
      case 'growth':
        return 'Growth & Marketing';
      case 'analytics':
        return 'Business & Analytics';
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip relative text-zinc-100">
      <main className="max-w-6xl mx-auto px-5 md:px-8 pt-8 md:pt-12 pb-32">
        {/* Lightweight Identity Row (no sticky header) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-14">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-3 text-left group"
            aria-label="Umar Naqvi Home"
          >
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center overflow-hidden group-hover:border-cyan-400/40 transition-colors shrink-0">
              <Image
                src={portfolioData.profile.logoUrl}
                alt="Umar Naqvi logo"
                width={30}
                height={30}
                priority
                className="object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-display font-semibold text-sm text-white">
                {portfolioData.profile.shortName}
              </span>
              <span className="block text-xs text-zinc-400">{portfolioData.profile.location}</span>
            </div>
          </button>

          <div className="flex items-center gap-2.5">
            <a
              href={portfolioData.profile.resumeUrl}
              download={portfolioData.profile.resumeFileName}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 hover:text-white px-3.5 py-2 rounded-full border border-white/10 hover:border-white/25 bg-white/[0.03] transition-colors"
            >
              <Download size={13} />
              Resume
            </a>
            <a
              href={portfolioData.profile.contact.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200 px-3.5 py-2 rounded-full border border-emerald-500/25 hover:border-emerald-400/45 bg-emerald-500/[0.08] transition-colors"
            >
              <MessageCircle size={13} />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-3">
              {portfolioData.profile.role} · {portfolioData.profile.secondaryRole}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.08] text-white mb-2.5">
              {portfolioData.profile.name}
            </h1>

            <p className="font-mono text-xs text-zinc-400 mb-5">
              Known online as <span className="text-zinc-200">Umar Naqvi</span> ·{' '}
              <Link
                href="/about"
                rel="author"
                className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
              >
                Official Profile
              </Link>
            </p>

            <p className="text-lg sm:text-xl text-zinc-100 font-medium leading-snug mb-4 max-w-2xl">
              {portfolioData.profile.tagline}
            </p>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mb-7">
              {portfolioData.profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-7">
              <button
                id="hero-ai-twin-btn"
                type="button"
                onClick={() => setActiveView('chat')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cyan-400 text-zinc-950 font-semibold text-sm hover:bg-cyan-300 transition-colors"
              >
                <Sparkles size={16} />
                Ask My AI Twin
              </button>
              <a
                href={portfolioData.profile.resumeUrl}
                download={portfolioData.profile.resumeFileName}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.09] text-white border border-white/10 hover:border-white/25 font-medium text-sm transition-colors"
              >
                <Download size={16} />
                Download Resume
              </a>
              <button
                type="button"
                onClick={() => setActiveView('contact')}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-zinc-300 hover:text-white hover:bg-white/[0.05] font-medium text-sm transition-colors"
              >
                Contact
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-zinc-400 border-t border-white/10 pt-5">
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <Briefcase size={13} className="text-cyan-400" />
                LeadIcon Technologies Pvt. Ltd.
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-zinc-500" />
                {portfolioData.profile.location}
              </span>
              <div className="flex items-center gap-3.5 sm:ml-auto">
                <a
                  href={portfolioData.profile.contact.socials.linkedin}
                  target="_blank"
                  rel="me noreferrer"
                  className="text-zinc-400 hover:text-cyan-400 transition-colors"
                  aria-label="Umar Naqvi on LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={portfolioData.profile.contact.socials.github}
                  target="_blank"
                  rel="me noreferrer"
                  className="text-zinc-400 hover:text-cyan-400 transition-colors"
                  aria-label="Umar Naqvi on GitHub"
                  title="GitHub"
                >
                  <Github size={16} />
                </a>
                <a
                  href={portfolioData.profile.contact.socials.instagram}
                  target="_blank"
                  rel="me noreferrer"
                  className="text-zinc-400 hover:text-cyan-400 transition-colors"
                  aria-label="Umar Naqvi on Instagram (@umar_irwin)"
                  title="Instagram (@umar_irwin)"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href={portfolioData.profile.contact.socials.x}
                  target="_blank"
                  rel="me noreferrer"
                  className="text-zinc-400 hover:text-cyan-400 transition-colors"
                  aria-label="Umar Naqvi on X (@umar_irwin)"
                  title="X (@umar_irwin)"
                >
                  <XBrandIcon size={14} />
                </a>
                <a
                  href={portfolioData.profile.contact.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-emerald-400 transition-colors"
                  aria-label="Chat with Umar Naqvi on WhatsApp"
                  title="WhatsApp Chat"
                >
                  <MessageCircle size={16} />
                </a>
                <a
                  href={`mailto:${portfolioData.profile.contact.email}`}
                  className="text-zinc-400 hover:text-cyan-400 transition-colors"
                  aria-label="Email Umar Naqvi"
                  title="Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Signature 24h to 72h Delivery Panel */}
          <div className="lg:col-span-5">
            <div className="surface-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
                    <Zap size={16} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-400">
                      LeadIcon Execution Model
                    </p>
                    <p className="text-xs text-zinc-400">Apr 2026 – Present · Bengaluru</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-zinc-200 font-tabular shrink-0">
                  24h / 72h
                </span>
              </div>

              <h2 className="font-display text-lg font-semibold text-white leading-snug mb-2">
                {portfolioData.deliveryWorkflow.headline}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                {portfolioData.deliveryWorkflow.description}
              </p>

              <ol className="space-y-4">
                {portfolioData.deliveryWorkflow.stages.map((stage, idx) => (
                  <li key={stage.window} className="flex gap-3.5 items-start">
                    <div className="flex flex-col items-center shrink-0 pt-0.5">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold ${
                          idx === 2
                            ? 'bg-cyan-400 text-zinc-950'
                            : 'bg-zinc-800 text-cyan-300 border border-white/10'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      {idx < portfolioData.deliveryWorkflow.stages.length - 1 && (
                        <span className="w-px h-8 bg-white/10 mt-1.5" aria-hidden="true" />
                      )}
                    </div>
                    <div className="pb-1">
                      <div className="flex flex-wrap items-baseline gap-2 mb-0.5">
                        <span className="text-sm font-semibold text-white">{stage.title}</span>
                        <span className="font-mono text-[11px] text-cyan-400 font-tabular">
                          {stage.window}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{stage.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Impact Metrics Strip */}
        <section
          aria-label="Key metrics"
          className="mt-14 md:mt-16 border-y border-white/10 py-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-6"
        >
          {portfolioData.socialProof.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-bold text-white font-tabular tracking-tight">
                {item.metric}
              </span>
              <span className="text-xs sm:text-sm font-medium text-zinc-200 mt-1">
                {item.label}
              </span>
              <span className="text-[11px] text-zinc-400 mt-0.5">{item.sub}</span>
            </div>
          ))}
        </section>

        {/* Experience Section */}
        <section id="experience" className="mt-20 scroll-mt-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-2">
                Career
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Experience
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              Spanning product operations, growth marketing, CRM analytics, and rapid 0 to 1 client delivery.
            </p>
          </div>

          <div className="space-y-5">
            {portfolioData.experience.map((job, idx) => (
              <article key={job.id} className="surface-panel-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 md:gap-6 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <h3 className="font-display text-xl font-semibold text-white">{job.org}</h3>
                      {idx === 0 && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 px-2 py-0.5 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm sm:text-base text-zinc-300 font-medium mt-0.5">
                      {job.role} <span className="text-zinc-500 font-normal">· {job.focus}</span>
                    </p>
                  </div>
                  <div className="md:text-right shrink-0">
                    <p className="font-mono text-xs text-zinc-200 font-tabular">{job.period}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{job.location}</p>
                  </div>
                </div>

                <div className="mb-4 pl-4 border-l-2 border-cyan-400/70 py-0.5">
                  <p className="text-sm text-zinc-200 leading-relaxed font-medium">
                    {job.highlight}
                  </p>
                </div>

                <ul className="space-y-2 mb-5">
                  {job.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm text-zinc-400 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-zinc-300 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-8">
            <div className="lg:col-span-7 surface-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-5">
                <GraduationCap size={18} className="text-cyan-400" />
                <h3 className="font-display text-lg font-semibold text-white">Education</h3>
              </div>
              <div className="space-y-6">
                {portfolioData.education.map((edu, i) => (
                  <div key={edu.id} className={i > 0 ? 'pt-6 border-t border-white/10' : ''}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h4 className="font-display text-base font-semibold text-white">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-xs text-zinc-400 font-tabular">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-cyan-300 font-medium mb-1">
                      {edu.institution} · <span className="text-zinc-200">{edu.meta}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 surface-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <Award size={18} className="text-cyan-400" />
                  <h3 className="font-display text-lg font-semibold text-white">Certifications</h3>
                </div>
                <ul className="space-y-3">
                  {portfolioData.certifications.map((cert) => (
                    <li
                      key={cert.name}
                      className="flex items-start justify-between gap-3 text-sm pb-3 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                    >
                      <span className="text-zinc-200 font-medium">{cert.name}</span>
                      <span className="text-xs text-zinc-400 shrink-0">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 mb-2">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {portfolioData.profile.languages.map((lang) => (
                    <span
                      key={lang}
                      className="text-xs text-zinc-200 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Shipped Products */}
        <section id="products" className="mt-20 scroll-mt-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-2">
                Live Builds
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Shipped Products
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              Production tools architected from concept to live deployment using AI-native workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {shippedProducts.map((project) => (
              <article
                key={project.id}
                onClick={() => setActiveView(project.id === 'ai-twin' ? 'chat' : project.id)}
                className="surface-panel-hover rounded-2xl p-6 sm:p-7 cursor-pointer flex flex-col justify-between gap-6 group"
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <ProjectVisual project={project} size="md" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                        Live · {project.year}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-white group-hover:text-cyan-200 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 mb-5">
                    {project.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200"
                      >
                        <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {project.techStackBadge.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-zinc-300 bg-white/[0.04] border border-white/10 px-2.5 py-0.5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  {project.id === 'ai-twin' ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveView('chat');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-cyan-400 text-zinc-950 hover:bg-cyan-300 px-4 py-2 rounded-full transition-colors"
                    >
                      <Sparkles size={13} />
                      {project.cta.text}
                    </button>
                  ) : (
                    <a
                      href={project.cta.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-cyan-400 text-zinc-950 hover:bg-cyan-300 px-4 py-2 rounded-full transition-colors"
                    >
                      {project.cta.text}
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  {project.secondaryLink && (
                    <Link
                      href={project.secondaryLink.link}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 hover:text-white px-4 py-2 rounded-full border border-white/10 hover:border-white/25 transition-colors"
                    >
                      {project.secondaryLink.text}
                      <ArrowRight size={13} />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Case Studies, Growth & Analytics Work */}
        <section id="work" className="mt-20 scroll-mt-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-2">
                Portfolio Archive
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Case Studies &amp; Projects
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 rounded-full bg-white/[0.03] border border-white/10"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  id={`filter-${opt.id}`}
                  role="tab"
                  aria-selected={workFilter === opt.id}
                  type="button"
                  onClick={() => setWorkFilter(opt.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    workFilter === opt.id
                      ? 'bg-cyan-400 text-zinc-950 font-semibold'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCaseStudies.map((project, idx) => {
              const isFeatured = workFilter === 'all' && idx === 0;
              return (
                <article
                  key={project.id}
                  onClick={() => setActiveView(project.id)}
                  className={`surface-panel-hover rounded-2xl p-6 cursor-pointer group ${
                    isFeatured
                      ? 'md:col-span-2 lg:col-span-3 flex flex-col lg:flex-row lg:items-center justify-between gap-6'
                      : 'flex flex-col justify-between gap-5'
                  }`}
                >
                  <div className={isFeatured ? 'flex-1 min-w-0' : ''}>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <ProjectVisual project={project} size={isFeatured ? 'md' : 'sm'} />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-300 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-full">
                        {isFeatured
                          ? `Featured · ${categoryLabel(project.category)}`
                          : categoryLabel(project.category)}
                      </span>
                    </div>

                    <h3
                      className={`font-display font-semibold text-white group-hover:text-cyan-200 transition-colors mb-2 ${
                        isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'
                      }`}
                    >
                      {project.heading}
                    </h3>
                    <p
                      className={`text-sm text-zinc-400 leading-relaxed ${
                        isFeatured ? 'max-w-3xl mb-4' : 'line-clamp-3'
                      }`}
                    >
                      {project.description}
                    </p>

                    {isFeatured && (
                      <div className="flex flex-wrap gap-2">
                        {project.techStackBadge.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] text-zinc-300 bg-white/[0.04] border border-white/10 px-2.5 py-0.5 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div
                    className={`flex items-center justify-between text-xs ${
                      isFeatured
                        ? 'lg:flex-col lg:items-end lg:justify-center lg:gap-3 lg:border-l lg:border-t-0 border-t border-white/10 pt-4 lg:pt-0 lg:pl-8 shrink-0'
                        : 'pt-4 border-t border-white/[0.07]'
                    }`}
                  >
                    <span className="font-mono text-zinc-400 font-tabular">{project.year}</span>
                    <span className="inline-flex items-center gap-1 text-cyan-400 font-medium group-hover:translate-x-0.5 transition-transform">
                      {isFeatured ? 'View Case Study' : 'Details'} <ArrowRight size={13} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Capabilities / Skills */}
        <section id="skills" className="mt-20 scroll-mt-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-2">
                Core Competencies
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                How I Work &amp; Tools
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              A balanced toolkit spanning paid acquisition, product operations, CRM analytics, and AI-assisted shipping.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {portfolioData.skills.map((category) => (
              <div key={category.title} className="surface-panel rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                  <Layers size={15} className="text-cyan-400" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {category.items.map((item) => (
                    <li key={item} className="text-xs sm:text-sm text-zinc-300 leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* About & Contact CTA */}
        <section id="contact" className="mt-20 scroll-mt-10">
          <div className="surface-panel rounded-2xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-2">
                Philosophy &amp; Contact
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                Built for speed, grounded in outcomes.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed whitespace-pre-wrap mb-6">
                {portfolioData.profile.aboutPreview}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                About Umar Naqvi &amp; Operating Model
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={portfolioData.profile.contact.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-4 rounded-xl bg-emerald-500/[0.08] hover:bg-emerald-500/[0.14] border border-emerald-500/25 hover:border-emerald-400/45 transition-all"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle size={17} className="text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-[11px] text-emerald-300/80">WhatsApp Chat</p>
                    <p className="text-sm text-white font-medium font-tabular">
                      {portfolioData.profile.contact.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-emerald-400 shrink-0" />
              </a>

              <a
                href={`mailto:${portfolioData.profile.contact.email}`}
                className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={17} className="text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-zinc-400">Email</p>
                    <p className="text-sm text-white font-medium truncate">
                      {portfolioData.profile.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-zinc-400 shrink-0" />
              </a>

              <a
                href={portfolioData.profile.contact.socials.linkedin}
                target="_blank"
                rel="me noreferrer"
                className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 transition-all"
              >
                <div className="flex items-center gap-3">
                  <Linkedin size={17} className="text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-[11px] text-zinc-400">LinkedIn</p>
                    <p className="text-sm text-white font-medium">in/mohammedumarnaqvi</p>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-zinc-400 shrink-0" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={portfolioData.profile.contact.socials.instagram}
                  target="_blank"
                  rel="me noreferrer"
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 text-xs font-medium text-zinc-200 transition-all"
                >
                  <Instagram size={15} className="text-cyan-400" />
                  @umar_irwin
                </a>
                <a
                  href={portfolioData.profile.contact.socials.x}
                  target="_blank"
                  rel="me noreferrer"
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 text-xs font-medium text-zinc-200 transition-all"
                >
                  <XBrandIcon size={13} />
                  @umar_irwin
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()}{' '}
            <Link
              href="/about"
              rel="author"
              className="text-zinc-200 hover:text-cyan-400 transition-colors"
            >
              Umar Naqvi
            </Link>{' '}
            ({portfolioData.profile.name}) · {AI_MODEL_CONFIG.displayName}
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2 whitespace-nowrap">
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/billflow-technical" className="hover:text-white transition-colors">
              BillFlow
            </Link>
            <a
              href={portfolioData.profile.resumeUrl}
              download={portfolioData.profile.resumeFileName}
              className="hover:text-white transition-colors"
            >
              Resume
            </a>
            <a
              href={portfolioData.profile.contact.socials.linkedin}
              target="_blank"
              rel="me noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={portfolioData.profile.contact.socials.instagram}
              target="_blank"
              rel="me noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={portfolioData.profile.contact.socials.x}
              target="_blank"
              rel="me noreferrer"
              className="hover:text-white transition-colors"
            >
              X
            </a>
            <a
              href={portfolioData.profile.contact.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors"
            >
              WhatsApp
            </a>
            <a href="/llms.txt" className="hover:text-white transition-colors">
              llms.txt
            </a>
          </div>
        </footer>
      </main>

      {/* Minimal Centered Floating Pill Dock */}
      <HomeFloatingDock
        activeSection={activeSection}
        activeView={activeView}
        onNavigateSection={navigateToSection}
        onScrollTop={scrollToTop}
        onOpenChat={() => setActiveView('chat')}
        onOpenContact={() => setActiveView('contact')}
      />

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 pb-24"
            onClick={() => setActiveView(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#0e1117] border border-white/15 rounded-2xl overflow-hidden max-h-[84vh] flex flex-col shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.heading}
            >
              <div className="p-6 sm:p-8 border-b border-white/10 flex items-start justify-between gap-4 shrink-0">
                <div className="flex items-start gap-4">
                  <ProjectVisual project={selectedProject} size="md" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 mb-1">
                      {categoryLabel(selectedProject.category)}
                      {selectedProject.year ? ` · ${selectedProject.year}` : ''}
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                      {selectedProject.heading}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView(null)}
                  className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar space-y-6">
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-3">
                      Key Highlights
                    </h3>
                    <ul className="space-y-2">
                      {selectedProject.metrics.map((m) => (
                        <li
                          key={m}
                          className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200"
                        >
                          <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-3">
                      Stack &amp; Methods
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStackBadge.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs text-zinc-200 bg-black/40 border border-white/10 px-2.5 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {selectedProject.technicalImplementation && (
                  <div className="pt-5 border-t border-white/10 space-y-5">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {selectedProject.technicalImplementation.title}
                    </h3>

                    {selectedProject.technicalImplementation.techDecisions && (
                      <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                          {selectedProject.technicalImplementation.techDecisions.title}
                        </h4>
                        <ul className="space-y-2">
                          {selectedProject.technicalImplementation.techDecisions.points.map(
                            (point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-sm text-zinc-300"
                              >
                                <CheckCircle2
                                  size={14}
                                  className="text-cyan-400 shrink-0 mt-1"
                                />
                                <span>{point}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}

                    {selectedProject.technicalImplementation.architectureChoice && (
                      <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1.5">
                          {selectedProject.technicalImplementation.architectureChoice.title}
                        </h4>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                          {selectedProject.technicalImplementation.architectureChoice.body}
                        </p>
                      </div>
                    )}

                    {selectedProject.technicalImplementation.aiIntegrationChallenge && (
                      <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1.5">
                          {selectedProject.technicalImplementation.aiIntegrationChallenge.title}
                        </h4>
                        <p className="text-sm text-zinc-300 mb-2">
                          {selectedProject.technicalImplementation.aiIntegrationChallenge.body}
                        </p>
                        <ul className="space-y-1.5">
                          {selectedProject.technicalImplementation.aiIntegrationChallenge.points.map(
                            (point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-sm text-zinc-300"
                              >
                                <CheckCircle2
                                  size={14}
                                  className="text-cyan-400 shrink-0 mt-1"
                                />
                                <span>{point}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}

                    {selectedProject.technicalImplementation.whyThisMattered && (
                      <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1.5">
                          {selectedProject.technicalImplementation.whyThisMattered.title}
                        </h4>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                          {selectedProject.technicalImplementation.whyThisMattered.body}
                        </p>
                      </div>
                    )}

                    {selectedProject.technicalImplementation.productInsight && (
                      <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1.5">
                          {selectedProject.technicalImplementation.productInsight.title}
                        </h4>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                          {selectedProject.technicalImplementation.productInsight.body}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  {selectedProject.cta.link === '#chat' ? (
                    <button
                      type="button"
                      onClick={() => askAiTwin(`Tell me more about ${selectedProject.title}`)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-400 text-zinc-950 font-semibold text-sm hover:bg-cyan-300 transition-colors"
                    >
                      <Sparkles size={15} />
                      {selectedProject.cta.text}
                    </button>
                  ) : (
                    <a
                      href={selectedProject.cta.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-400 text-zinc-950 font-semibold text-sm hover:bg-cyan-300 transition-colors"
                    >
                      {selectedProject.cta.text}
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  {selectedProject.secondaryLink && (
                    <Link
                      href={selectedProject.secondaryLink.link}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/30 text-zinc-200 text-sm font-medium transition-colors"
                    >
                      {selectedProject.secondaryLink.text}
                      <ArrowRight size={14} />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      askAiTwin(`Summarize ${selectedProject.title} and its impact.`)
                    }
                    className="sm:ml-auto inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-cyan-400 transition-colors"
                  >
                    <Sparkles size={13} />
                    Ask AI Twin
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Twin Chat Modal */}
      <AnimatePresence>
        {activeView === 'chat' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 sm:pb-24"
            onClick={() => setActiveView(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg bg-[#0d1016] border border-white/15 sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden flex flex-col h-[88vh] sm:h-[600px]"
              role="dialog"
              aria-modal="true"
              aria-label="AI Portfolio Twin"
            >
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 bg-[#11151d] shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                    <Sparkles size={16} className="text-cyan-400" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-semibold text-white">
                      Umar’s AI Portfolio Twin
                    </h2>
                    <p className="font-mono text-[10px] text-cyan-400 uppercase tracking-wider">
                      {AI_MODEL_CONFIG.badge}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView(null)}
                  className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close AI Twin chat"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 custom-scrollbar min-h-0">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col justify-center items-center text-center px-3 py-6">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-4">
                      <Bot size={22} className="text-cyan-400" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white mb-1.5">
                      Ask anything about Umar’s work
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 max-w-xs leading-relaxed mb-6">
                      Trained on his LeadIcon 24h to 72h delivery workflow, shipped SaaS products, growth campaigns, and MBA background.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {QUICK_PROMPTS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => {
                            if (!isLoading) {
                              setChatError(null);
                              void append({ role: 'user', content: q });
                            }
                          }}
                          className="text-xs text-zinc-200 bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-cyan-400/35 px-3 py-2 rounded-xl transition-colors text-left"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.map((m, idx) => (
                  <div
                    key={m.id || idx}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] px-4 py-3 rounded-2xl flex gap-2.5 text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-cyan-400 text-zinc-950 font-medium rounded-br-sm'
                          : 'bg-white/[0.06] text-zinc-200 border border-white/10 rounded-bl-sm'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0 opacity-75">
                        {m.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                      </span>
                      <div className="whitespace-pre-wrap break-words">{m.content}</div>
                    </div>
                  </div>
                ))}

                {isLoading && messages[messages.length - 1]?.role === 'user' && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-2.5 bg-white/[0.06] border border-white/10 text-zinc-300 text-xs rounded-2xl rounded-bl-sm px-4 py-3">
                      <Clock size={13} className="text-cyan-400 animate-spin" />
                      Thinking with {AI_MODEL_CONFIG.displayName}...
                    </div>
                  </div>
                )}

                {chatError && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-red-500/10 border border-red-500/30 px-3.5 py-3 text-xs text-red-200">
                    <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-400" />
                    <div>
                      <p className="font-medium text-red-100 mb-0.5">Could not generate response</p>
                      <p className="text-red-200/80 break-words">{chatError}</p>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              <form
                onSubmit={handleFormSubmit}
                className="p-4 border-t border-white/10 bg-[#0a0d12] shrink-0"
              >
                <div className="flex gap-2 items-end">
                  <textarea
                    id="ai-chat-input"
                    value={input}
                    onChange={handleInputChange}
                    placeholder="Ask about LeadIcon, BillFlow, or experience..."
                    rows={1}
                    className="flex-1 bg-white/[0.05] border border-white/10 focus:border-cyan-400/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none resize-none min-h-[42px] max-h-28 transition-colors"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleFormSubmit(e);
                      }
                    }}
                  />
                  <button
                    id="ai-chat-send"
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="p-2.5 rounded-xl bg-cyan-400 text-zinc-950 hover:bg-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
                    aria-label="Send message"
                  >
                    <Send size={17} />
                  </button>
                </div>
                <p className="text-[10px] text-center text-zinc-400 mt-2 font-mono">
                  AI can make mistakes.{' '}
                  <a
                    href={portfolioData.profile.contact.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    Chat on WhatsApp
                  </a>{' '}
                  or{' '}
                  <button
                    type="button"
                    onClick={() => setActiveView('contact')}
                    className="underline hover:text-cyan-400 transition-colors"
                  >
                    contact Umar
                  </button>
                  .
                </p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {activeView === 'contact' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 pb-24"
            onClick={() => setActiveView(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#0e1117] border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Contact Umar Naqvi"
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">Get in Touch</h2>
                  <p className="text-xs text-zinc-400 mt-0.5">{portfolioData.profile.location}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView(null)}
                  className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10"
                  aria-label="Close contact dialog"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="space-y-3">
                <a
                  href={portfolioData.profile.contact.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-emerald-500/[0.09] hover:bg-emerald-500/15 border border-emerald-500/25 hover:border-emerald-400/45 transition-all"
                >
                  <MessageCircle size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-[11px] text-emerald-300/80">Chat on WhatsApp</p>
                    <p className="text-sm font-medium text-white font-tabular">
                      {portfolioData.profile.contact.phone}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${portfolioData.profile.contact.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 transition-all"
                >
                  <Mail size={18} className="text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-zinc-400">Email</p>
                    <p className="text-sm font-medium text-white truncate">
                      {portfolioData.profile.contact.email}
                    </p>
                  </div>
                </a>
                <a
                  href={`tel:${portfolioData.profile.contact.phone}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 transition-all"
                >
                  <Phone size={18} className="text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-[11px] text-zinc-400">Call</p>
                    <p className="text-sm font-medium text-white font-tabular">
                      {portfolioData.profile.contact.phone}
                    </p>
                  </div>
                </a>
                <a
                  href={portfolioData.profile.contact.socials.linkedin}
                  target="_blank"
                  rel="me noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 transition-all"
                >
                  <Linkedin size={18} className="text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-[11px] text-zinc-400">LinkedIn</p>
                    <p className="text-sm font-medium text-white">Connect on LinkedIn</p>
                  </div>
                </a>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={portfolioData.profile.contact.socials.instagram}
                    target="_blank"
                    rel="me noreferrer"
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 text-xs font-medium text-zinc-200 transition-all"
                  >
                    <Instagram size={14} className="text-cyan-400" />
                    @umar_irwin
                  </a>
                  <a
                    href={portfolioData.profile.contact.socials.x}
                    target="_blank"
                    rel="me noreferrer"
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/35 text-xs font-medium text-zinc-200 transition-all"
                  >
                    <XBrandIcon size={12} />
                    @umar_irwin
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
