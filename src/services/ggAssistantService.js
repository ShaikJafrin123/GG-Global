/**
 * GG Assistant response service.
 *
 * Currently uses a local knowledge-based responder grounded in GG Global's
 * published site content because no live AI backend is connected.
 *
 * To integrate a live AI API later, set `API_ENDPOINT` (or read from
 * `import.meta.env.VITE_GG_ASSISTANT_API_URL`) and return the API's reply
 * string from `getAssistantResponse`.
 */

const CONTACT_EMAIL = 'business@ggglobal.in';
const API_ENDPOINT = import.meta.env?.VITE_GG_ASSISTANT_API_URL || '';

export const WELCOME_MESSAGE =
  "Hello! Welcome to GG Global. I'm your GG Assistant. How can I help you today?";

export const QUICK_TOPICS = [
  'Workforce Solutions',
  'Domain Operations',
  'Marketing Solutions',
  'Investment Solutions',
  'How We Work',
  'Contact Us',
];

const KNOWLEDGE_BASE = [
  {
    priority: 3,
    keywords: [
      'contact us',
      'contact',
      'email',
      'reach',
      'talk to',
      'mail',
      'partnership',
      'get in touch',
      'connect',
    ],
    reply: `You can reach the GG Global team directly by email at ${CONTACT_EMAIL}.`,
  },
  {
    priority: 3,
    keywords: [
      'workforce solutions',
      'workforce',
      'staffing',
      'contract staffing',
      'talent',
      'hire',
      'hiring',
      'dedicated team',
      'dedicated teams',
      'pod',
      'pods',
      'squad',
      'eor',
      'payroll',
      'global talent',
      'need people',
    ],
    reply:
      'Workforce Solutions provides qualified professionals who work as an extension of your team. Offerings include:\n• Contract Staffing (3–24+ month engagements)\n• Dedicated Teams & Pods (curated squads aligned to your stack and time zone)\n• Global Talent Deployment (full EOR and cross-border payroll across 18+ markets)\n\nFor tailored support, email ' +
      CONTACT_EMAIL +
      '.',
  },
  {
    priority: 3,
    keywords: [
      'domain operations',
      'domain ops',
      'p2p',
      'procure-to-pay',
      'procure to pay',
      'accounts payable',
      'ap',
      'reconciliation',
      'procurement',
      'finance ops',
      'sla',
      'sox',
      'managed function',
    ],
    reply:
      'Domain Operations manages specialized business functions governed by contractual SLAs, with a 99.4% SLA accuracy benchmark and real-time KPI reporting:\n• Procure-to-Pay (P2P) — <48h invoice ingestion\n• Accounts Payable & Reconciliation — SOX-ready audit trails\n• Finance Operations — General ledger reconciliations & Day-3 close support\n• Procurement Operations — Supplier risk screening & tail-spend governance\n\nReach out to ' +
      CONTACT_EMAIL +
      ' to discuss your operating model.',
  },
  {
    priority: 3,
    keywords: ['marketing solutions', 'marketing', 'brand', 'campaign', 'growth marketing'],
    reply:
      'GG Global offers Marketing Solutions to provide specialized marketing talent and structured operational support designed to help your business grow efficiently. Visit the Marketing Solutions page or email ' +
      CONTACT_EMAIL +
      ' to discuss your specific needs.',
  },
  {
    priority: 3,
    keywords: [
      'investment solutions',
      'investment',
      'mutual funds',
      'pms',
      'gift city',
      'bonds',
      'ncds',
      'nps',
      'invoice discounting',
      'corporate fds',
      'las',
      'p2p lending',
      'qrops',
      'iepf',
      'estate planning',
      'insurance',
    ],
    reply:
      'GG Global offers Investment Solutions spanning Investment (Mutual Funds, PMS, GIFT City, Bonds & NCDs, NPS, Invoice Discounting, Corporate FDs, LAS, P2P Lending), Services (QROPS, IEPF Claims, Tax & Estate Planning), and Insurance. Visit the Investment Solutions page or email ' +
      CONTACT_EMAIL +
      ' to learn more.',
  },
  {
    priority: 2,
    keywords: [
      'how we work',
      'process',
      'method',
      'methodology',
      'onboard',
      'onboarding',
      'transition',
      'step',
      'steps',
      'deploy',
      'scale',
      'understand',
    ],
    reply:
      'Our 5-step methodology is structured for smooth execution:\n1. Understand — Process & talent discovery\n2. Build — Curation & squad architecture\n3. Deploy — Seamless parallel onboarding\n4. Manage — Governance, KPIs & quality QA\n5. Scale — Continuous process optimization\n\nVisit the How We Work section on the Workforce Solutions page for full details.',
  },
  {
    priority: 2,
    keywords: ['insight', 'insights', 'interview', 'globally unscripted', 'jeff leong', 'blog'],
    reply:
      'Our Insights section features Globally Unscripted — our executive interview series featuring unfiltered conversations with global leaders, including Owl Cyber Defense CFO Jeff Leong on capital efficiency, resilient operations, and global growth.',
  },
  {
    priority: 1,
    keywords: [
      'about gg global',
      'about us',
      'gg global',
      'who are you',
      'what do you do',
      'company',
      'overview',
      'about',
    ],
    reply:
      'GG Global is an international workforce and domain operations partner. We provide embedded specialist talent (Workforce Solutions) and managed business functions governed by contractual SLAs (Domain Operations), along with Marketing Solutions and Investment Solutions.\n\nEmail ' +
      CONTACT_EMAIL +
      ' to start a conversation.',
  },
  {
    priority: 1,
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
    reply:
      "Hello! I'm here to help you explore GG Global's Workforce Solutions, Domain Operations, Marketing Solutions, Investment Solutions, methodology, and contact details. What would you like to know?",
  },
  {
    priority: 1,
    keywords: ['thank', 'thanks', 'appreciate'],
    reply: `You're welcome! Let me know if you have any other questions, or email us anytime at ${CONTACT_EMAIL}.`,
  },
];

function keywordMatches(text, keyword) {
  if (keyword.includes(' ') || keyword.includes('-')) {
    return text.includes(keyword);
  }
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
}

function getLocalResponse(input) {
  const normalized = input.toLowerCase().trim();
  if (!normalized) {
    return 'Please enter a question about GG Global and I will be glad to help.';
  }

  let bestMatch = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (keywordMatches(normalized, kw)) {
        score += (kw.includes(' ') ? 3 : 1) * (entry.priority || 1);
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch) {
    return bestMatch.reply;
  }

  return `I can help with questions about GG Global, Workforce Solutions, Domain Operations, Marketing Solutions, Investment Solutions, How We Work, and general business inquiries. For specific inquiries, please contact our team directly at ${CONTACT_EMAIL}.`;
}

export async function getAssistantResponse(message, history = []) {
  // Future AI backend hook: set VITE_GG_ASSISTANT_API_URL to connect a live API.
  if (API_ENDPOINT) {
    const res = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
    });
    if (!res.ok) {
      throw new Error(`Assistant API error: ${res.status}`);
    }
    const data = await res.json();
    if (typeof data?.reply === 'string' && data.reply.trim()) {
      return data.reply;
    }
  }

  // Local automated guide fallback (no live AI backend connected).
  await new Promise((resolve) => setTimeout(resolve, 260));
  return getLocalResponse(message);
}
