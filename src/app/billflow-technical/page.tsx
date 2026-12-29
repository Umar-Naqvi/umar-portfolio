import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { Metadata } from 'next';
import { AI_MODEL_CONFIG } from '@/lib/data';

const SITE_URL = 'https://umarnaqvi-portfolio.vercel.app';

export const metadata: Metadata = {
  title: 'BillFlow Technical Deep Dive by Umar Naqvi',
  description:
    'Technical and product architecture breakdown of BillFlow, built by Umar Naqvi (Mohammed Umar Ben Naqvi): an offline-first invoicing SaaS using Next.js, Firebase, Tailwind CSS, and Vercel for Indian SMBs.',
  alternates: {
    canonical: '/billflow-technical',
  },
  openGraph: {
    title: 'BillFlow Technical Deep Dive | Built by Umar Naqvi',
    description:
      'How Umar Naqvi (Mohammed Umar Ben Naqvi) architected and shipped BillFlow from concept to 100+ active daily users in week one.',
    url: `${SITE_URL}/billflow-technical`,
    type: 'article',
  },
};

const challenges = [
  {
    title: 'Challenge 1: Offline-First Data Architecture',
    problem:
      'Firebase is cloud-first. How do you build a reliable offline experience when the database expects internet?',
    solution: [
      'Enabled Firebase’s offline persistence layer for uninterrupted invoicing.',
      'Handled conflict resolution patterns for edits across fluctuating connections.',
      'Used Firestore atomic transactions for accurate stock and inventory updates.',
    ],
    noteTitle: 'Architecture Trade-off',
    noteBody:
      'Chose Firestore over traditional SQL for built-in real-time sync, out-of-the-box offline persistence, and simple userId-scoped security rules. Accepted eventual consistency instead of strict ACID guarantees, which is ideal for SMB invoicing.',
  },
  {
    title: 'Challenge 2: Mobile-First UX With Complex Workflows',
    problem:
      'Invoicing combines customer selection, item search, tax math, and PDF export, yet must feel instant on budget Android phones.',
    solution: [
      'Built a Unified Invoice Hub switching smoothly between All Invoices and By Customer.',
      'Implemented virtualized lists and React Context to keep rendering responsive.',
      'Lazy-loaded PDF generation so it only executes when the user requests a download.',
    ],
    noteTitle: 'Performance Result',
    noteBody:
      'Sub-2s initial load on 3G, end-to-end invoice creation in under 10 seconds, and instant offline draft saving via local buffering.',
  },
  {
    title: 'Challenge 3: Payment UX for Low-Tech Users',
    problem:
      'UPI is ubiquitous in India, so sharing invoices and collecting payments had to match how shop owners already communicate.',
    solution: [
      'Auto-generated UPI QR codes directly from business details.',
      'Rendered shareable PNG QR cards with invoice context and branding.',
      'Integrated native share actions for instant WhatsApp and SMS distribution.',
    ],
    noteTitle: 'Why This Mattered',
    noteBody:
      'Small retailers in India rarely email invoices; they send them on WhatsApp. Designing for actual user behavior drove 100+ active daily users in week one.',
  },
];

export default function BillflowTechnicalPage() {
  const billflowJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${SITE_URL}/billflow-technical#article`,
        url: `${SITE_URL}/billflow-technical`,
        headline: 'BillFlow: Technical Deep Dive: Offline-First Invoicing SaaS by Umar Naqvi',
        description:
          'Technical and product breakdown of BillFlow, an offline-first mobile invoicing SaaS architected and shipped in 3 weeks by Umar Naqvi (Mohammed Umar Ben Naqvi).',
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/billflow-technical#software` },
        inLanguage: 'en-IN',
        dateModified: '2026-12-29',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/billflow-technical#software`,
        name: 'BillFlow',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Android, iOS (PWA)',
        url: 'https://billflow.shop',
        description:
          'Offline-first, mobile-native invoicing SaaS built for Indian SMBs with Next.js, Firebase, Tailwind CSS, and Vercel.',
        author: { '@id': `${SITE_URL}/#person` },
        creator: { '@id': `${SITE_URL}/#person` },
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
            name: 'BillFlow Technical Deep Dive',
            item: `${SITE_URL}/billflow-technical`,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen w-full text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(billflowJsonLd) }}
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
            href="https://billflow.shop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-cyan-400 text-zinc-950 hover:bg-cyan-300 px-3.5 py-1.5 rounded-lg transition-colors"
          >
            Live Product
            <ExternalLink size={13} />
          </a>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-5 md:px-8 py-14 md:py-20 space-y-14">
        <section className="text-left">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-3">
            Technical &amp; Product Case Study · Built by{' '}
            <Link href="/about" rel="author" className="underline underline-offset-4 hover:text-cyan-300">
              Umar Naqvi
            </Link>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white mb-4">
            BillFlow: Technical Deep Dive
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mb-6">
            How <strong className="text-zinc-200 font-medium">Umar Naqvi (Mohammed Umar Ben Naqvi)</strong>{' '}
            architected and shipped an offline-first, mobile-native invoicing SaaS for Indian SMBs
            from concept to live deployment in 3 weeks, reaching 100+ active daily users in week one.
          </p>
          <a
            href="https://billflow.shop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Visit billflow.shop <ExternalLink size={15} />
          </a>
        </section>

        {/* Problem */}
        <section className="surface-panel rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">The Problem</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 mb-2">
                User Pain
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Indian SMB owners were stuck between fast, error-prone pen &amp; paper and slow,
                internet-dependent spreadsheets.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 mb-2">
                Market Gap
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Most invoicing apps assumed stable connectivity, a luxury many small shops don’t have
                during peak billing hours.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 mb-2">
                Product Insight
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Design for the worst case (zero internet and a budget Android phone) and everything
                else feels effortless.
              </p>
            </div>
          </div>
        </section>

        {/* Technical Challenges */}
        <section className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Engineering &amp; Product Decisions
          </h2>
          {challenges.map((c) => (
            <article key={c.title} className="surface-panel rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl font-semibold text-white">{c.title}</h3>
              <p className="text-sm italic text-zinc-400">“{c.problem}”</p>
              <ul className="space-y-2">
                {c.solution.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 mb-1.5">
                  {c.noteTitle}
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed">{c.noteBody}</p>
              </div>
            </article>
          ))}
        </section>

        {/* Stack & Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="surface-panel rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">System Stack</h2>
            <div className="space-y-3 text-sm text-zinc-300">
              <p>
                <span className="text-cyan-400 font-medium">Frontend:</span> Next.js App Router
                (PWA), TypeScript, Tailwind CSS, ShadCN UI.
              </p>
              <p>
                <span className="text-cyan-400 font-medium">Backend:</span> Firebase Auth,
                Firestore (offline persistence), Cloud Storage for PDF archival.
              </p>
              <p>
                <span className="text-cyan-400 font-medium">Deployment:</span> Vercel / GitHub
                continuous deployment with Add-to-Home-Screen manifest.
              </p>
            </div>
          </div>

          <div className="surface-panel rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">Security &amp; Performance</h2>
            <div className="space-y-3 text-sm text-zinc-300">
              <p>
                <span className="text-cyan-400 font-medium">Data Isolation:</span> Every record
                carries a <code className="font-mono text-xs text-zinc-200">userId</code> enforced
                in Firestore security rules.
              </p>
              <p>
                <span className="text-cyan-400 font-medium">Speed:</span> Lighthouse 98/100
                performance, FCP &lt;1.5s, TTI &lt;2.5s.
              </p>
              <p>
                <span className="text-cyan-400 font-medium">Reliability:</span> Tested with 50+ line
                items and full network dropouts.
              </p>
            </div>
          </div>
        </section>

        {/* AI Twin Callout */}
        <section className="surface-panel rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <Sparkles size={18} className="text-cyan-400" />
            <h2 className="font-display text-xl font-bold text-white">
              Companion Build: AI Portfolio Twin
            </h2>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Built directly into{' '}
            <Link href="/" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4">
              Umar Naqvi’s portfolio
            </Link>{' '}
            so recruiters and collaborators can ask questions instead of skimming static PDFs.
            Powered by Google’s{' '}
            <span className="text-zinc-100 font-medium">{AI_MODEL_CONFIG.displayName}</span> (
            <code className="font-mono text-xs text-cyan-300">{AI_MODEL_CONFIG.id}</code>) for fast,
            low-latency streaming responses grounded on LeadIcon work, resumes, and case studies.
          </p>
          <ul className="space-y-1.5 text-sm text-zinc-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-1" />
              <span>Resilient SSE streaming via Next.js App Router API routes</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-1" />
              <span>Multi-turn role sanitization and clean error states</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-1" />
              <span>Configurable model ID via <code className="font-mono text-xs">GEMINI_MODEL</code> env var</span>
            </li>
          </ul>
        </section>

        <footer className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
          <span>
            BillFlow Technical Case Study by{' '}
            <Link href="/about" rel="author" className="text-zinc-300 hover:text-cyan-400 transition-colors">
              Umar Naqvi
            </Link>
          </span>
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
            ← Return to Portfolio
          </Link>
        </footer>
      </div>
    </main>
  );
}
