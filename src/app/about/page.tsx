import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  BarChart3,
  Briefcase,
  GraduationCap,
  Lightbulb,
  Rocket,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data';

const SITE_URL = 'https://umarnaqvi-portfolio.vercel.app';

export const metadata: Metadata = {
  title: 'About Umar Naqvi (Mohammed Umar Ben Naqvi)',
  description:
    'About Umar Naqvi (Mohammed Umar Ben Naqvi): Business Development Associate at LeadIcon Technologies (Bengaluru) delivering working apps in 24h and finalized products in 72h, AI-Native Builder, and Golden Gate University MBA.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Umar Naqvi (Mohammed Umar Ben Naqvi)',
    description:
      'Operating model, philosophy, education (MBA 3.82/4.00), and LeadIcon Technologies 24h → 72h product delivery workflow of Umar Naqvi.',
    url: `${SITE_URL}/about`,
    type: 'profile',
  },
};

const philosophyPoints = [
  {
    icon: <Zap className="text-cyan-400" size={20} />,
    title: 'Working Product in 24 Hours, Finalized in 72',
    body: 'At LeadIcon Technologies, I translate initial customer contact into a working app or product within 24 hours, then iterate directly with feedback to optimize and finalize within 72 hours. Seeing real software accelerates alignment far faster than static docs.',
  },
  {
    icon: <Rocket className="text-cyan-400" size={20} />,
    title: 'Ship to Learn, Don’t Plan to Perfection',
    body: 'I shipped BillFlow’s MVP quickly to validate demand with real shop owners and hit 100+ active daily users in week one. Real usage always teaches more than ten internal review cycles.',
  },
  {
    icon: <Lightbulb className="text-cyan-400" size={20} />,
    title: 'AI is the Implementation Layer, Not the Strategy',
    body: 'AI Twin (Gemini 3.5 Flash-Lite) and NoteVault use AI as the engine, but the product is better UX, faster insight, and lower friction. I start from customer pain points before picking models or tools.',
  },
  {
    icon: <BarChart3 className="text-cyan-400" size={20} />,
    title: 'Metrics Over Opinions',
    body: 'Whether optimizing CTR, CPC, CVR, and ROAS on paid campaigns, tracking SAP CRM pipeline velocity, or measuring active users and retention on SaaS builds, decisions stay anchored in measurable business outcomes.',
  },
  {
    icon: <Target className="text-cyan-400" size={20} />,
    title: 'Constraints Breed Clarity',
    body: 'Building an offline-first billing app for Indian SMBs and gamifying algebra past a 7-minute engagement drop-off forced sharp scoping, cutting nice-to-haves so the core job-to-be-done shines.',
  },
  {
    icon: <Users className="text-cyan-400" size={20} />,
    title: 'Build for Real-World Environments',
    body: 'Design for low-bandwidth devices, busy store owners, and non-technical operators first. If a product feels effortless for them, adoption follows naturally.',
  },
];

const faqs = [
  {
    q: 'Who is Umar Naqvi?',
    a: 'Umar Naqvi (full name: Mohammed Umar Ben Naqvi) is a Bengaluru-based Product, Growth & Business Operations professional and AI-Native Builder with 3+ years of combined experience across LeadIcon Technologies, Renuka Automotive (Ashok Leyland), freelance digital marketing/web development, and REDISO International. He holds an MBA in Marketing from Golden Gate University (GPA 3.82/4.00).',
  },
  {
    q: 'What does Umar Naqvi do at LeadIcon Technologies?',
    a: 'At LeadIcon Technologies Pvt. Ltd. (Apr 2026 – Present), Umar Naqvi works across business development, product strategy, technology, and growth for AI, CRM, scanning software, and market research products, providing solutions within 24 hours with working apps and products, then optimizing and finalizing them within 72 hours from initial customer contact.',
  },
  {
    q: 'What products has Umar Naqvi built?',
    a: 'He built BillFlow (an offline-first invoicing SaaS at billflow.shop reaching 100+ active daily users in week one), his AI Portfolio Twin powered by Gemini 3.5 Flash-Lite, DukaanBill (offline billing PWA & SaaS growth model), NoteVault (AI study platform), and Algebra Quest (gamified EdTech concept).',
  },
];

export default function AboutPage() {
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${SITE_URL}/about#aboutpage`,
        url: `${SITE_URL}/about`,
        name: 'About Umar Naqvi (Mohammed Umar Ben Naqvi)',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        about: { '@id': `${SITE_URL}/#person` },
        description:
          'Biography, rapid 24h to 72h delivery workflow at LeadIcon Technologies, product philosophy, education, and certifications of Umar Naqvi (Mohammed Umar Ben Naqvi).',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Umar Naqvi Portfolio',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'About Umar Naqvi',
            item: `${SITE_URL}/about`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen w-full text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <header className="sticky top-0 z-30 bg-[#090b0f]/82 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft size={16} />
            Umar Naqvi Portfolio
          </Link>
          <a
            href={portfolioData.profile.resumeUrl}
            download={portfolioData.profile.resumeFileName}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-zinc-300 hover:text-white px-3.5 py-1.5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
          >
            Download Resume
          </a>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-5 md:px-8 py-14 md:py-20 space-y-16">
        {/* Hero */}
        <section>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-4">
            About Umar Naqvi · Mohammed Umar Ben Naqvi
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-white mb-6">
            I bridge business requirements, growth strategy, and rapid AI-native execution.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-3xl">
            I’m <strong className="text-zinc-100 font-semibold">Umar Naqvi</strong> (full name{' '}
            <strong className="text-zinc-100 font-semibold">Mohammed Umar Ben Naqvi</strong>),
            based in Bengaluru. I work as a Business Development Associate at{' '}
            <span className="text-zinc-100 font-medium">LeadIcon Technologies Pvt. Ltd.</span>{' '}
            across product strategy, technology, growth marketing, and customer delivery. I don’t
            write code manually line-by-line; I architect solutions, align stakeholders, and direct
            AI workflows so teams move from idea to working product in hours instead of months.
          </p>
        </section>

        {/* Rapid Delivery Process */}
        <section className="surface-panel rounded-2xl p-6 sm:p-9">
          <div className="flex items-center gap-2.5 mb-2">
            <Briefcase size={16} className="text-cyan-400" />
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-400">
              How I Deliver at LeadIcon Technologies
            </p>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            From initial customer contact to finalized product in 72 hours.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
            Solutions span AI, CRM, scanning software, and market research, built directly around
            what customers and teams need to operate faster.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {portfolioData.deliveryWorkflow.stages.map((stage, i) => (
              <div
                key={stage.window}
                className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.07]"
              >
                <span className="font-mono text-xs text-cyan-400 font-tabular block mb-2">
                  0{i + 1} · {stage.window}
                </span>
                <h3 className="font-display text-base font-semibold text-white mb-2">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Philosophy */}
        <section>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-2">
            Principles
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8">
            Product &amp; Growth Philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {philosophyPoints.map((point) => (
              <div
                key={point.title}
                className="surface-panel rounded-2xl p-6 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                  {point.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-white leading-snug">
                  {point.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{point.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="surface-panel rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-5">
              <GraduationCap size={18} className="text-cyan-400" />
              <h2 className="font-display text-lg font-semibold text-white">Education</h2>
            </div>
            <div className="space-y-5">
              {portfolioData.education.map((edu, i) => (
                <div key={edu.id} className={i > 0 ? 'pt-5 border-t border-white/[0.08]' : ''}>
                  <p className="font-mono text-xs text-zinc-500 font-tabular mb-1">{edu.period}</p>
                  <h3 className="font-display text-base font-semibold text-white">{edu.degree}</h3>
                  <p className="text-sm text-cyan-300 mt-0.5">{edu.institution}</p>
                  <p className="text-xs text-zinc-400 mt-1">{edu.meta}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <Award size={18} className="text-cyan-400" />
                <h2 className="font-display text-lg font-semibold text-white">Certifications</h2>
              </div>
              <ul className="space-y-3">
                {portfolioData.certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-start justify-between gap-3 text-sm pb-3 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                  >
                    <span className="text-zinc-200 font-medium">{cert.name}</span>
                    <span className="text-xs text-zinc-500 shrink-0">{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/[0.08]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-2">
                Languages &amp; Interests
              </p>
              <p className="text-xs text-zinc-300 mb-2">
                {portfolioData.profile.languages.join(' · ')}
              </p>
              <p className="text-xs text-zinc-500">{portfolioData.profile.hobbies.join(' · ')}</p>
            </div>
          </div>
        </section>

        {/* Quick Facts / FAQ for readers & search clarity */}
        <section className="surface-panel rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-xl font-bold text-white">Quick Facts About Umar Naqvi</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="pb-4 border-b border-white/[0.06] last:border-b-0 last:pb-0">
                <h3 className="text-sm font-semibold text-zinc-100 mb-1">{item.q}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap gap-4 text-xs">
            <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
              Explore Umar Naqvi’s Portfolio →
            </Link>
            <Link href="/billflow-technical" className="text-zinc-300 hover:text-cyan-400 transition-colors">
              Read BillFlow Deep Dive →
            </Link>
            <a
              href={portfolioData.profile.contact.socials.linkedin}
              target="_blank"
              rel="me noreferrer"
              className="text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              LinkedIn →
            </a>
            <a
              href={portfolioData.profile.contact.socials.instagram}
              target="_blank"
              rel="me noreferrer"
              className="text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              Instagram (@umar_irwin) →
            </a>
            <a
              href={portfolioData.profile.contact.socials.x}
              target="_blank"
              rel="me noreferrer"
              className="text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              X (@umar_irwin) →
            </a>
            <a
              href={portfolioData.profile.contact.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </section>

        <footer className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
          <span>
            © {new Date().getFullYear()} Umar Naqvi ({portfolioData.profile.name})
          </span>
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
            ← Return to Umar Naqvi’s Portfolio
          </Link>
        </footer>
      </div>
    </main>
  );
}
