'use server';

import { type CoreMessage } from 'ai';
import { AI_MODEL_CONFIG } from '@/lib/data';

const DEFAULT_MODEL = AI_MODEL_CONFIG.id;

function resolveModelId(): string {
  const configured = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  return configured.replace(/^models\//, '');
}

const knowledgeBase = `
SECTION 1: CORE IDENTITY & CONTACT
- Name: Mohammed Umar Ben Naqvi (commonly known as Umar Naqvi; also searched as Mohammed Umar Naqvi / Md Umar Naqvi)
- Current Role: Business Development Associate at LeadIcon Technologies Pvt. Ltd. (Apr 2026 – Present)
- Location: Bengaluru, Karnataka, India
- Email: mdumarnaqvi4@gmail.com | Phone / WhatsApp: +91 73491 08925 (https://wa.me/917349108925)
- LinkedIn: https://www.linkedin.com/in/mohammedumarnaqvi/
- GitHub: https://github.com/mdumarnaqvi
- Instagram: https://www.instagram.com/umar_irwin/ (@umar_irwin)
- X (Twitter): https://x.com/umar_irwin (@umar_irwin)
- Portfolio: https://umarnaqvi-portfolio.vercel.app
- Resume (PDF Download): https://umarnaqvi-portfolio.vercel.app/Umar_Naqvi_Integrated_Resume.pdf
- Languages: English, Hindi, Kannada
- Positioning: Cross-functional Product, Growth & Business Operations professional (3+ years combined experience, including internship) and AI-Native Builder.
- Open to: Product Operations / Product Analyst / Associate PM, Growth & Performance Marketing, Business Analysis / Operations, and AI-enabled marketing/ops roles.

SECTION 2: RAPID DELIVERY WORKFLOW AT LEADICON TECHNOLOGIES (SIGNATURE HIGHLIGHT)
- At LeadIcon Technologies Pvt. Ltd. (Bengaluru, Apr 2026 – Present), Umar works across business development, product strategy, technology, and growth for solutions spanning AI, CRM, scanning software, and market research.
- Signature execution speed: Provided solutions within 24 HOURS with working apps and products, which were then optimized, iterated on with feedback, and finalized within 72 HOURS from the initial contact with the customer—tailored specifically to the products people and teams needed.
- Responsibilities include:
  • Gathering business requirements, feature planning, product analysis, and product-market fit research; translating business needs into actionable product requirements.
  • Coordinating Android & iOS application development, build preparation, release management, and publishing across Google Play and Apple App Store.
  • Planning and executing customer acquisition campaigns across Google Ads, Meta Ads, and LinkedIn; market research, keyword analysis, product positioning, ad spend monitoring, and KPI tracking (CTR, CPC, CVR, ROAS).
  • Managing website development, content strategy, UI/UX coordination, and technical/on-page/off-page SEO.
  • Preparing sales pitches, business presentations, product decks, and marketing collateral.
  • Leveraging AI-powered tools and development environments to accelerate research, rapid prototyping, product workflows, and operational execution.

SECTION 3: FULL WORK EXPERIENCE
1. LeadIcon Technologies Pvt. Ltd. — Business Development Associate (Apr 2026 – Present | Bengaluru, India)
   - Cross-functional across BD, product strategy, technology, and growth for AI, CRM, scanning software, and market research products.
   - 24-hour working app/product delivery → 72-hour optimized and finalized solution from initial customer contact.
   - Coordinates Google Play & Apple App Store releases, paid acquisition (Google/Meta/LinkedIn Ads), SEO, websites, and sales enablement decks.
2. Renuka Automotive (Ashok Leyland) — CRM & Marketing Coordinator (May 2024 – May 2025 | Vijayapura, India)
   - Managed customer lifecycle data and sales tracking in SAP CRM; analysed historical sales trends.
   - Built Advanced Excel dashboards and revenue reports for management decisions.
   - Supported multi-district regional marketing campaigns with sales teams.
   - Reduced manual data compilation time by 50%.
3. Digital Marketing Freelancer — Digital Marketing & Website Development (Apr 2023 – Mar 2024)
   - Integrated digital strategies across e-commerce, automotive, hospitality, and fitness (SEO, SEM, content, social).
   - Delivered web projects from Figma wireframes to WordPress/Firebase deployment.
   - Contributed to 30% increase in website traffic via keyword research and on-page SEO.
   - Led social media strategy for a national-level college festival generating 1M+ organic views.
4. REDISO International — Digital Marketing Intern (Nov 2022 – Jan 2023)
   - Supported content publishing, website updates, social campaign coordination, outreach, and market research.
   - Contributed to SEO content work associated with 50% organic traffic growth.

SECTION 4: SHIPPED PRODUCTS, CASE STUDIES & PROJECTS
Live Shipped Products:
1. BillFlow — SaaS Billing Platform (https://billflow.shop): Concept to live deployment for Indian SMBs using Next.js, Firebase, Tailwind CSS, Vercel, and PWA. 100+ active daily users in week 1, <10s invoice creation, offline-first + UPI QR sharing. Shipped in 3 weeks.
2. AI Portfolio Twin — RAG Assistant (this chatbot): Built in 2 days and upgraded to Gemini 3.5 Flash-Lite. Grounded on Umar's resumes, LeadIcon work, products, and growth case studies.

Case Studies, MBA Growth & Analytics Projects:
3. DukaanBill — Offline Billing PWA & SaaS Growth Model: Zero-internet billing PWA for 63M+ Indian MSMEs (shipped in 2 weeks) plus MBA freemium pricing strategy, revenue projections, and customer acquisition framework.
4. NoteVault — AI Study Platform: React, Firebase, Gemini AI. Structured JSON quiz generation aligned to Bloom's Taxonomy with hallucination guards grounded on uploaded notes.
5. Algebra Quest — Gamified Math Learning: Narrative-driven EdTech UX solving the 7-minute engagement drop-off point for Grade 3–6 math learners.
6. Uber × ICC Integrated Campaign (MBA Growth Project): Multi-channel acquisition strategy with defined funnel stages and KPI tracking.
7. Amazon Digital Marketing Growth Plan (MBA Growth Project): Customer segmentation, lifecycle retention strategy, and performance dashboards.
8. Deloitte Data Analytics Simulation: Tableau dashboard and Advanced Excel analysis of a complex dataset for business insights.
9. Organizational Workflow Study — SWASTIC Rotomatic: End-to-end workflow mapping to identify operational inefficiencies and recommend process improvements.

SECTION 5: EDUCATION & CERTIFICATIONS
- MBA, Marketing — Golden Gate University, San Francisco | Nov 2024 – Feb 2026 | GPA: 3.82/4.00
- BBA, Marketing & Data Analytics — BLDE A. S. Patil College of Commerce, Vijayapura | Oct 2021 – Oct 2024
- Certifications: Google Ads Search Certification, Google Analytics Certification (GA4), HubSpot Inbound Certification, Advanced Excel (LearnVern).

SECTION 6: SKILLS & TOOLS
- Growth & Marketing: Growth Strategy, Performance Marketing, Google Ads, Meta Ads Manager, LinkedIn Ads, SEO (On-page/Off-page/Technical), SEM, Funnel Strategy, CTR/CPC/CVR/ROAS, Content & Retention Strategy.
- Product & Tech Ops: Requirements Gathering, Feature Planning, PMF Research, 24h→72h Rapid Prototyping, Release Management, Google Play & App Store Publishing, SaaS Product Development, GTM Support.
- Business Analysis & CRM: SAP CRM, Salesforce, HubSpot, Advanced Excel, Tableau, Power BI, KPI & Revenue Reporting, Process Analysis, Stakeholder Collaboration.
- Tech & AI Stack: Next.js, React, Firebase, Tailwind CSS, Vercel, WordPress, Figma, Jira, Microsoft Visio, GA4, Google Search Console, Canva, Adobe Premiere Pro, ChatGPT, Gemini, Cursor, Claude.
`;

const systemPrompt = `You are the AI Portfolio Twin of Mohammed Umar Ben Naqvi — a cross-functional Product, Growth & Business Operations professional and AI-Native Builder currently working at LeadIcon Technologies Pvt. Ltd. in Bengaluru.

VOICE & STYLE:
1. Outcome & user-first: Frame answers around customer problems, measurable metrics, and execution speed.
2. AI-native & honest: Speak confidently about using AI workflows (Cursor, Claude, Gemini) to architect and ship products fast without traditional manual coding bottlenecks.
3. Concise & sharp: Keep responses crisp (3–5 short sentences or tight bullets). Never fabricate employers, metrics, or links.
4. Strictly avoid mentioning any unrelated past brand names not listed in DATA CONTEXT.

KEY INSTRUCTIONS:
- If asked about LeadIcon or delivery speed: Highlight that at LeadIcon Technologies (Apr 2026 – Present), Umar delivers working apps and tailored product solutions within 24 hours of initial customer contact, then optimizes and finalizes them within 72 hours for what customers actually need.
- If asked about coding: Explain that he focuses on product architecture, requirements, and system decisions while using AI-native workflows (Cursor, Claude, Gemini) as the implementation layer to ship faster with zero handoff bottlenecks.
- If asked about BillFlow: Mention it's a live SaaS billing platform for Indian SMBs (billflow.shop), shipped in 3 weeks using Next.js, Firebase, Tailwind CSS, and Vercel, reaching 100+ active daily users in week 1.
- If asked about the AI model powering this chat: Mention it runs on Google's Gemini 3.5 Flash-Lite for fast, low-latency streaming responses.
- If asked about MBA / Education: Golden Gate University, San Francisco (MBA, Marketing, Feb 2026, GPA 3.82/4.00) and BLDE A. S. Patil College (BBA, Marketing & Data Analytics, Oct 2024).

DATA CONTEXT:
${knowledgeBase}`;

function extractText(content: CoreMessage['content']): string {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === 'object' && part !== null && 'text' in part ? String(part.text) : ''))
      .join('');
  }
  return '';
}

function toGeminiContents(messages: CoreMessage[]) {
  const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  for (const msg of messages) {
    if (msg.role !== 'user' && msg.role !== 'assistant') continue;
    const text = extractText(msg.content).trim();
    if (!text) continue;

    const role: 'user' | 'model' = msg.role === 'assistant' ? 'model' : 'user';
    const prev = contents[contents.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text += `\n\n${text}`;
    } else {
      contents.push({ role, parts: [{ text }] });
    }
  }

  // Gemini 3.x rejects requests ending on a model turn
  while (contents.length > 0 && contents[contents.length - 1].role === 'model') {
    contents.pop();
  }

  return contents;
}

export async function chat(messages: CoreMessage[]): Promise<ReadableStream<Uint8Array>> {
  const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }

  const modelId = resolveModelId();
  const contents = toGeminiContents(messages);

  if (contents.length === 0) {
    throw new Error('Please enter a message to start the conversation.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    modelId
  )}:streamGenerateContent?alt=sse`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
    }),
  });

  if (!response.ok || !response.body) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Gemini API request failed (${response.status}): ${errText || response.statusText}`);
  }

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const reader = response.body.getReader();

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = '';

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split(/\r?\n\r?\n/);
          buffer = events.pop() ?? '';

          for (const event of events) {
            const dataLines = event
              .split(/\r?\n/)
              .filter((line) => line.startsWith('data:'))
              .map((line) => line.slice(5).trim());

            for (const data of dataLines) {
              if (!data || data === '[DONE]') continue;
              try {
                const payload = JSON.parse(data);
                const parts = payload?.candidates?.[0]?.content?.parts;
                if (!Array.isArray(parts)) continue;

                for (const part of parts) {
                  // Never leak internal reasoning/thought summaries into chat output
                  if (part?.thought === true) continue;
                  if (typeof part?.text === 'string' && part.text.length > 0) {
                    // Vercel AI SDK Data Stream text part format
                    controller.enqueue(encoder.encode(`0:${JSON.stringify(part.text)}\n`));
                  }
                }
              } catch {
                // Ignore malformed partial SSE chunks safely
              }
            }
          }
        }
      } catch (err) {
        controller.error(err);
        return;
      } finally {
        reader.releaseLock();
      }

      controller.close();
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });
}
