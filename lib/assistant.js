/**
 * NOVA assistant: a small rule-based chatbot that runs fully in the browser.
 * No AI API, no network calls. It scores the visitor's message against a
 * list of intents (keywords + phrases) and returns the best matching answer.
 */

export const greeting =
  "Hi, I'm the NOVA assistant. Ask me about our services, work, process or how to get in touch.";

export const suggestions = [
  "What services do you offer?",
  "Show me your work",
  "How long does a project take?",
  "How can I contact you?"
];

const contactLink = { label: "Go to contact form", href: "#contact" };
const servicesLink = { label: "See services", href: "#services" };
const workLink = { label: "See our work", href: "#work" };

// Single words are matched exactly (with small typo tolerance); phrases must appear as written.
const intents = [
  {
    id: "greeting",
    words: ["hi", "hello", "hey", "hola", "namaste", "vanakkam"],
    phrases: ["good morning", "good afternoon", "good evening"],
    answer: "Hello! What would you like to know about NOVA?"
  },
  {
    id: "thanks",
    words: ["thanks", "thank", "thx", "appreciate"],
    phrases: ["thank you"],
    answer: "You're welcome! Anything else I can help with?"
  },
  {
    id: "bye",
    words: ["bye", "goodbye", "cya"],
    phrases: ["see you", "talk later"],
    answer: "Thanks for stopping by. Reach out any time you have a project in mind."
  },
  {
    id: "lumina",
    boost: 5,
    words: ["lumina"],
    phrases: [],
    answer:
      "Lumina is an e-commerce website we designed around simplicity, with a calm layout, clear product focus and an easy path to checkout.",
    link: workLink
  },
  {
    id: "vertex",
    boost: 5,
    words: ["vertex"],
    phrases: [],
    answer:
      "Vertex is a SaaS dashboard that turns complex data into clear, readable views like revenue, users and growth.",
    link: workLink
  },
  {
    id: "monochrome",
    boost: 5,
    words: ["monochrome"],
    phrases: [],
    answer:
      "Monochrome is a bold, minimal brand identity for a creative brand, covering logo, typography and colour palette.",
    link: workLink
  },
  {
    id: "aura",
    boost: 5,
    words: ["aura"],
    phrases: [],
    answer:
      "Aura is a mobile app experience built around a mindful daily routine, with a gentle interface and progress tracking.",
    link: workLink
  },
  {
    id: "uiux",
    words: ["ux", "ui", "interface", "wireframe", "prototype", "usability"],
    phrases: ["ui ux", "user experience", "user interface", "ui/ux"],
    answer:
      "Our UI/UX design covers research, wireframes and prototypes. We focus on interfaces that feel obvious to use.",
    link: servicesLink
  },
  {
    id: "webdev",
    words: ["web", "website", "development", "developer", "nextjs", "react", "frontend", "coding", "code"],
    phrases: ["web development", "next js", "web app"],
    answer:
      "We build fast, accessible and responsive websites and web apps using modern tools like Next.js and React, with CMS integration when needed.",
    link: servicesLink
  },
  {
    id: "branding",
    words: ["brand", "branding", "logo", "identity", "typography", "guidelines"],
    phrases: ["brand identity", "visual identity"],
    answer:
      "Brand identity work includes logo, type, colour and guidelines, so your brand has a clear voice and a consistent look everywhere.",
    link: servicesLink
  },
  {
    id: "marketing",
    words: ["marketing", "seo", "campaign", "ads", "social", "content", "audience"],
    phrases: ["digital marketing", "paid social"],
    answer:
      "Digital marketing covers SEO, content and paid social campaigns that reach the right people and show you what is working.",
    link: servicesLink
  },
  {
    id: "services",
    words: ["service", "services", "offer", "offering", "provide", "specialize", "specialise"],
    phrases: ["what do you do", "what can you do", "what you do"],
    answer:
      "We offer four services: UI/UX Design, Web Development, Brand Identity and Digital Marketing. Ask about any of them for more detail.",
    link: servicesLink
  },
  {
    id: "portfolio",
    words: ["portfolio", "work", "works", "projects", "project", "examples", "showcase", "case"],
    phrases: ["past work", "previous work", "case study"],
    answer:
      "Our selected work includes Lumina (e-commerce), Vertex (SaaS dashboard), Monochrome (brand identity) and Aura (mobile app).",
    link: workLink
  },
  {
    id: "timeline",
    words: ["long", "time", "timeline", "duration", "deadline", "weeks", "deliver", "delivery", "fast", "quick"],
    phrases: ["how long", "how soon", "turnaround time"],
    answer:
      "Timelines depend on scope. A focused website often takes a few weeks, while larger products and brand systems take longer. Share your deadline in the contact form and we'll plan around it.",
    link: contactLink
  },
  {
    id: "pricing",
    words: ["price", "pricing", "cost", "costs", "budget", "quote", "rate", "rates", "charge", "fee", "expensive", "cheap"],
    phrases: ["how much"],
    answer:
      "We quote each project by scope, so there is no fixed price list. Tell us what you're building and your budget range, and we'll send a clear estimate.",
    link: contactLink
  },
  {
    id: "process",
    words: ["process", "workflow", "steps", "approach", "method"],
    phrases: ["how do you work", "how it works", "how does it work", "your process", "the process", "how you work"],
    answer:
      "We start by understanding your goals, then move through strategy, design, build and launch. You see progress along the way and can give feedback at each stage.",
    link: contactLink
  },
  {
    id: "contact",
    words: ["contact", "email", "mail", "reach", "touch", "talk", "message", "call", "hire", "start", "enquiry", "inquiry"],
    phrases: ["get in touch", "work with you", "work together", "start a project"],
    answer:
      "You can email hello@nova.studio or use the contact form with your name, email and a short message. We reply within two working days.",
    link: contactLink
  },
  {
    id: "about",
    words: ["nova", "studio", "agency", "company", "team", "who"],
    phrases: ["about you", "about nova", "who are you", "tell me about"],
    answer:
      "NOVA is a creative digital studio. We bring strategy, design and engineering together to build digital experiences, brands and websites for ambitious brands.",
    link: { label: "Back to top", href: "#home" }
  },
  {
    id: "tech",
    words: ["tech", "stack", "technology", "technologies", "tailwind", "framework", "vercel"],
    phrases: ["tech stack", "built with"],
    answer:
      "This site is built with Next.js (App Router), React, JavaScript, Tailwind CSS and Lucide icons, and it's hosted on Vercel.",
  },
  {
    id: "careers",
    words: ["job", "jobs", "career", "careers", "intern", "internship", "vacancy", "hiring", "apply"],
    phrases: ["work for you", "join the team"],
    answer:
      "For roles or internships, email hello@nova.studio with a short intro and a link to your portfolio.",
  },
  {
    id: "location",
    words: ["location", "office", "where", "address", "remote", "based"],
    phrases: ["where are you"],
    answer:
      "We work remotely with clients around the world. The quickest way to reach us is hello@nova.studio.",
    link: contactLink
  }
];

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

// True when two words differ by at most one edit (typo tolerance for longer words).
function withinOneEdit(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function score(intent, normalized, tokens) {
  let total = 0;
  const padded = ` ${normalized} `;

  for (const phrase of intent.phrases) {
    if (padded.includes(` ${normalize(phrase)} `)) total += 3;
  }

  for (const word of intent.words) {
    if (tokens.includes(word)) total += intent.boost ?? 2;
    else if (
      word.length >= 5 &&
      tokens.some((t) => t.length >= 5 && (withinOneEdit(t, word) || (t.startsWith(word) && t.length <= word.length + 4)))
    ) {
      total += 2;
    }
  }

  return total;
}

export function getReply(input) {
  const normalized = normalize(input);
  if (!normalized) {
    return { text: "Type a question and I'll do my best to help." };
  }

  const tokens = normalized.split(" ");
  let best = null;
  let bestScore = 0;

  for (const intent of intents) {
    const s = score(intent, normalized, tokens);
    if (s > bestScore) {
      best = intent;
      bestScore = s;
    }
  }

  if (best && bestScore >= 2) {
    return { text: best.answer, link: best.link };
  }

  return {
    text: "I'm not sure about that one. I can answer questions about our services, work, process, timelines and contact details, or you can send the team a message.",
    link: contactLink
  };
}
