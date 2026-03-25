"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  ChartColumn,
  Globe,
  Mail,
  Megaphone,
  MessageCircle,
  Mic,
  QrCode,
  ShoppingCart,
  Smartphone,
  Sparkles,
  BadgeDollarSign,
  TrendingUp,
  UtensilsCrossed,
  Wrench,
  Scissors,
} from "lucide-react";
import ChatWidget from "./ChatWidget";
import CountUpNumber from "./CountUpNumber";
import VoiceDemo from "./VoiceDemo";

const heroCards = [
  {
    title: "Leads Today",
    value: 32,
    prefix: "+",
    detail: "Qualified and routed in real time",
    position: "left-0 top-32 w-[220px]",
    animation: { y: [0, -12, 0], rotate: [-1, 0.6, -1] },
    duration: 4.8,
  },
  {
    title: "AI Calls Active",
    value: 8,
    detail: "Voice agents currently handling demand",
    position: "right-0 top-20 w-[220px]",
    animation: { y: [0, 14, 0], rotate: [1, -0.6, 1] },
    duration: 5.2,
  },
  {
    title: "Revenue",
    value: 1240,
    prefix: "$",
    detail: "Tracked from connected workflows",
    position: "bottom-0 right-16 w-[240px]",
    animation: { y: [0, -10, 0], rotate: [-0.6, 0.8, -0.6] },
    duration: 5.5,
  },
  {
    title: "Bookings",
    value: 19,
    detail: "Confirmed automatically",
    position: "left-16 bottom-10 w-[200px]",
    animation: { y: [0, 12, 0], rotate: [0.6, -0.8, 0.6] },
    duration: 5.8,
  },
];

const aboutLines = [
  "Most local businesses are working hard...",
  "but not growing the way they should.",
  "Missed calls.",
  "No tracking.",
  "No system.",
  "That’s not how businesses scale.",
  "We change that.",
];

const transformationCards = [
  {
    title: "AI Website",
    description: "Converts attention into action with clear structure and instant next steps.",
    icon: Globe,
  },
  {
    title: "AI Assistant",
    description: "Answers questions and reduces hesitation before leads disappear.",
    icon: Bot,
  },
  {
    title: "Voice Agent",
    description: "Handles calls, qualifies demand, and books appointments automatically.",
    icon: Mic,
  },
  {
    title: "Dashboard",
    description: "Shows the numbers that matter so decisions come from data, not guesswork.",
    icon: ChartColumn,
  },
  {
    title: "Growth Engine",
    description: "Connects campaigns, funnels, and follow-up into one repeatable system.",
    icon: TrendingUp,
  },
];

const serviceCards = [
  {
    title: "Website",
    icon: Globe,
    description: "AI-enabled site architecture built for speed, clarity, and mobile conversion.",
  },
  {
    title: "Voice Agent",
    icon: Mic,
    description: "Answers calls, handles bookings, and keeps demand moving after hours.",
  },
  {
    title: "CRM Dashboard",
    icon: ChartColumn,
    description: "Tracks leads, revenue, and pipeline movement in one operating view.",
  },
  {
    title: "QR Smart Card",
    icon: QrCode,
    description: "Turns every scan into a live funnel that bridges offline and online.",
  },
  {
    title: "Ecommerce",
    icon: ShoppingCart,
    description: "Supports payments, orders, and automated follow-up without extra clutter.",
  },
  {
    title: "Growth Engine",
    icon: Megaphone,
    description: "Connects ads, social media, and campaigns to measurable business outcomes.",
  },
];

const liveExamples = [
  {
    title: "Restaurant",
    subtitle: "Ordering and customer flow built for busy service windows.",
    icon: UtensilsCrossed,
    panelTitle: "Live restaurant ops",
    metrics: ["Orders 42", "Inventory green", "Calls routed"],
    features: [
      "Online ordering",
      "AI answers questions",
      "Voice takes calls",
      "Inventory tracking",
    ],
  },
  {
    title: "Salon",
    subtitle: "Booking, repeat visits, and personalized service retention.",
    icon: Scissors,
    panelTitle: "Client memory board",
    metrics: ["Style memory", "Repeat bookings", "AI suggestions"],
    features: [
      "Booking system",
      "Style memory",
      "AI recommendations",
      "Automated follow-up",
    ],
  },
  {
    title: "Mechanic",
    subtitle: "Operational clarity for appointments, repairs, and estimates.",
    icon: Wrench,
    panelTitle: "Service command view",
    metrics: ["VIN lookup", "Repair stages", "Parts updates"],
    features: [
      "VIN lookup integration",
      "Service tracking",
      "AI suggestions",
      "Customer update flows",
    ],
  },
];

const growthCards = [
  {
    title: "Social Media",
    description: "Connect Instagram and Facebook so discovery turns into trackable demand.",
    icon: Smartphone,
  },
  {
    title: "Email + Coupons",
    description: "Run reminder flows, offers, and coupon automation without manual chasing.",
    icon: Mail,
  },
  {
    title: "Ads Engine",
    description: "Launch targeted campaigns focused on qualified leads and measurable growth.",
    icon: BadgeDollarSign,
  },
];

const metrics = [
  { label: "Revenue", value: 18240, prefix: "$", change: "+22%" },
  { label: "Leads", value: 418, change: "+17%" },
  { label: "Peak Time", value: 7, suffix: "pm", change: "Best booking window" },
];

const faqItems = [
  {
    question: "How do AI voice agents work for small businesses?",
    answer:
      "HumanAI connects an AI voice agent to your calls so it can answer questions, qualify leads, and route or book customers automatically. It behaves like a front desk layer that keeps working when the team is busy.",
  },
  {
    question: "Can I use HumanAI with my existing website?",
    answer:
      "Yes. HumanAI can work as a complete AI website for business or connect into your current site as a conversion and automation layer. That keeps your brand intact while improving results.",
  },
  {
    question: "How does AI help increase bookings?",
    answer:
      "AI reduces delay between interest and action. With an automated booking system, AI voice agent support, and smarter follow-up, more visitors turn into real appointments instead of dropping off.",
  },
  {
    question: "Is this suitable for restaurants, salons, mechanics?",
    answer:
      "Yes. HumanAI is designed for local service businesses that need calls answered, bookings handled, and operations tracked. Restaurants, salons, and mechanics all fit naturally into that model.",
  },
  {
    question: "What is included in the AI system?",
    answer:
      "HumanAI combines an AI website for business, an AI voice agent, a CRM dashboard for small business, and a growth layer for campaigns, follow-up, and lead capture. It is built to function as one connected system.",
  },
];

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.4 21v-7.4h2.5l.4-3h-2.9V8.7c0-.9.3-1.5 1.5-1.5h1.6V4.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.9v2.2H8v3h2.5V21h2.9Z" />
    </svg>
  );
}

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.2 8.4A1.7 1.7 0 1 0 6.2 5a1.7 1.7 0 0 0 0 3.4ZM4.8 9.9h2.9V19H4.8V9.9Zm4.8 0h2.7v1.2h.1c.4-.7 1.3-1.5 2.8-1.5 3 0 3.6 2 3.6 4.5V19h-2.9v-4.1c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V19H9.6V9.9Z" />
    </svg>
  );
}

const socialLinks = [
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
  { href: "https://facebook.com", label: "Facebook", icon: FacebookIcon },
  { href: "https://wa.me", label: "WhatsApp", icon: MessageCircle },
  { href: "https://linkedin.com", label: "LinkedIn", icon: LinkedInIcon },
];

const chartPoints = "0,120 70,100 140,108 210,68 280,80 350,30 420,48 490,12";
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Dashboard() {
  return (
    <div id="top" className="mx-auto flex w-full max-w-[1200px] flex-col px-4 sm:px-6 lg:px-8">
      <section className="section-space grid items-center gap-12 lg:grid-cols-[0.4fr_0.6fr]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative space-y-8"
        >
          <motion.div
            animate={{ opacity: [0.24, 0.42, 0.24] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-12 top-20 h-52 w-52 rounded-full bg-orange-500/40 blur-3xl"
          />

          <div className="relative inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-orange-200">
            <Sparkles className="h-4 w-4" />
            Business Transformation Experience
          </div>

          <div className="relative max-w-[650px] space-y-6">
            <h1 className="font-display text-5xl uppercase leading-[1.1] tracking-[0.08em] text-white sm:text-6xl">
              <span className="block">You don’t need another website.</span>
              <span className="mt-4 block gradient">You need a system</span>
              <span className="mt-6 block text-[0.58em] font-medium lowercase tracking-[0.18em] text-zinc-200">
                that runs your business.
              </span>
            </h1>

            <h2 className="text-xl font-medium text-zinc-200">
              AI Website, Voice Agent, and CRM Growth System for Local Service Businesses
            </h2>

            <p className="max-w-[650px] text-lg text-zinc-300">
              HumanAI is built for local service businesses that need an AI
              website for business, an AI voice agent, and a CRM dashboard for
              small business growth in one clear system.
            </p>
            <p className="max-w-[650px] text-base text-zinc-400">
              It combines lead capture, automated booking system flows, voice
              automation, and data clarity so local service businesses can grow
              without relying on disconnected tools.
            </p>
          </div>

          <div className="mb-12 flex flex-wrap gap-4">
            <motion.a
              href="#examples"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="glow-orange inline-flex min-h-12 items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500 px-6 py-3.5 text-sm font-semibold text-black"
            >
              See AI Website Demo for Local Businesses
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="#experience"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="inline-flex min-h-12 items-center rounded-full border border-white/12 bg-white/6 px-6 py-3.5 text-sm font-medium text-zinc-100"
            >
              Explore AI Voice Agent Demo
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.05 }}
          className="relative min-h-[560px]"
        >
          <div className="absolute inset-0 opacity-20">
            <div className="h-full w-full bg-gradient-to-r from-orange-500 via-orange-400/30 to-transparent blur-3xl" />
          </div>

          <motion.div
            animate={{ y: [0, -14, 0], rotate: [-0.4, 0.6, -0.4] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="card glow-orange absolute inset-x-10 top-8 z-10 p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                  Live Command View
                </p>
                <p className="mt-3 text-3xl font-semibold text-white">
                  <CountUpNumber value={18240} prefix="$" />
                </p>
              </div>
              <div className="rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 text-xs uppercase tracking-[0.24em] text-orange-200">
                Growth Online
              </div>
            </div>

            <div className="rounded-[28px] border border-white/8 bg-black/35 p-5">
              <div className="flex items-end gap-3">
                {[45, 66, 58, 80, 96, 78, 112].map((height, index) => (
                  <motion.div
                    key={height}
                    initial={{ height: 16 }}
                    whileInView={{ height }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    className="flex-1 rounded-full bg-gradient-to-t from-orange-500 to-orange-200"
                  />
                ))}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {heroCards.slice(0, 3).map((card) => (
                  <div
                    key={card.title}
                    className="rounded-3xl border border-white/8 bg-white/[0.03] p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                      {card.title}
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-white">
                      <CountUpNumber value={card.value} prefix={card.prefix} />
                    </p>
                    <p className="mt-2 text-sm text-zinc-400">{card.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {heroCards.map((card) => (
            <motion.div
              key={card.title}
              animate={card.animation}
              transition={{
                repeat: Infinity,
                duration: card.duration,
                ease: "easeInOut",
              }}
              className={`card ${
                card.title === "Leads Today" ? "glow-orange" : ""
              } absolute z-20 hidden p-5 md:block ${card.position}`}
            >
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                {card.title}
              </p>
              <p className="mt-3 text-3xl font-semibold text-white">
                <CountUpNumber value={card.value} prefix={card.prefix} />
              </p>
              <p className="mt-2 text-sm text-zinc-400">{card.detail}</p>
            </motion.div>
          ))}

          <div className="absolute inset-x-0 bottom-0 flex gap-3 overflow-x-auto pb-2 md:hidden">
            {heroCards.map((card) => (
              <div key={`${card.title}-mobile`} className="card min-w-[220px] p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                  {card.title}
                </p>
                <p className="mt-3 text-2xl font-semibold text-white">
                  <CountUpNumber value={card.value} prefix={card.prefix} />
                </p>
                <p className="mt-2 text-sm text-zinc-400">{card.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="about" className="section-space mt-6">
        <div className="mx-auto flex max-w-[600px] flex-col items-center text-center">
          {aboutLines.map((line, index) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className={`${
                index >= aboutLines.length - 2 ? "text-white" : "text-zinc-300"
              } mb-6 text-2xl leading-[1.7] last:mb-0 sm:text-3xl`}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="mb-8 flex max-w-[650px] flex-col gap-6">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            What We Do
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            AI Website, Voice Agents &amp; CRM Growth System for Small Businesses
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {transformationCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -4, scale: 1.03, rotateX: 8, rotateY: -6 }}
                className="card hover-card w-full max-w-[210px] p-6 [transform-style:preserve-3d]"
              >
                <motion.div
                  whileHover={{ rotate: 6, scale: 1.08, y: -2 }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-400/25 bg-orange-500/12 text-orange-300"
                >
                  <Icon className="h-6 w-6" />
                </motion.div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-zinc-400">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="services" className="section-space">
        <div className="mb-8 flex max-w-[650px] flex-col gap-6">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Services
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            AI Tools Built for Local Service Businesses
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {serviceCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="card hover-card p-7"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-400/25 bg-orange-500/12 text-orange-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-4 max-w-[28ch] text-base text-zinc-300">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="examples" className="section-space">
        <div className="mb-8 flex max-w-[650px] flex-col gap-6">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Live Examples
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            AI Systems for Restaurants, Salons, Mechanics &amp; Local Businesses
          </h2>
        </div>

        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {liveExamples.map((example, index) => {
            const Icon = example.icon;

            return (
              <motion.article
                key={example.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="card hover-card min-w-[320px] snap-start p-7 sm:min-w-[430px]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-400/25 bg-orange-500/12 text-orange-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-orange-300">
                      {example.title}
                    </p>
                    <h3 className="mt-2 text-3xl font-semibold text-white">
                      {[
                        "AI Website for Restaurant Business",
                        "AI System for Salon Business",
                        "AI Platform for Mechanics",
                      ][index]}
                    </h3>
                  </div>
                </div>

                <div className="mt-6 rounded-[28px] border border-white/8 bg-black/28 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                      {example.panelTitle}
                    </p>
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-orange-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {example.metrics.map((metric) => (
                      <div
                        key={metric}
                        className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3 text-xs uppercase tracking-[0.16em] text-zinc-300"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-6 text-base text-zinc-300">{example.subtitle}</p>
                <div className="mt-6 space-y-3">
                  {example.features.map((feature) => (
                    <div
                      key={feature}
                      className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="experience" className="section-space">
        <div className="mb-8 flex max-w-[650px] flex-col gap-6">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            AI Experience
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            Your customers don’t browse. They interact.
          </h2>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[400px_1fr] lg:justify-between">
          <div className="w-full max-w-[400px]">
            <ChatWidget />
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-[560px]">
              <VoiceDemo />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-[100px]">
        <div className="mb-8 flex max-w-[650px] flex-col">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Data &amp; Control
          </p>
          <h2 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
            You’re not guessing anymore. You’re making decisions.
          </h2>
          <p className="mt-8 max-w-[650px] text-base text-zinc-300">
            Key metrics appear first, then the supporting detail around when demand peaks and where revenue moves.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="card glow-orange grid gap-6 p-6 lg:grid-cols-[1.3fr_0.7fr] lg:p-8"
        >
          <div className="rounded-[32px] border border-white/8 bg-black/28 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                  Revenue Trend
                </p>
                <p className="mt-3 text-3xl font-semibold text-white">
                  <CountUpNumber value={18240} prefix="$" />
                </p>
              </div>
              <div className="rounded-full border border-orange-400/25 bg-orange-500/12 px-3 py-1 text-xs uppercase tracking-[0.24em] text-orange-200">
                Connected Metrics
              </div>
            </div>

            <div className="mt-8">
              <svg viewBox="0 0 490 130" className="h-[220px] w-full">
                <defs>
                  <linearGradient id="chart-stroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ff7a00" />
                    <stop offset="100%" stopColor="#ffd18a" />
                  </linearGradient>
                </defs>
                <motion.polyline
                  points={chartPoints}
                  fill="none"
                  stroke="url(#chart-stroke)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
                {[
                  [0, 120],
                  [70, 100],
                  [140, 108],
                  [210, 68],
                  [280, 80],
                  [350, 30],
                  [420, 48],
                  [490, 12],
                ].map(([x, y]) => (
                  <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#fff3de" />
                ))}
              </svg>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {["Mon", "Tue", "Wed", "Thu"].map((day, index) => (
                <div
                  key={day}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                    {day}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    <CountUpNumber value={[1800, 2240, 2100, 2980][index]} prefix="$" />
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-[28px] border border-white/8 bg-black/25 p-5"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                  {metric.label}
                </p>
                <p className="mt-3 text-3xl font-semibold text-white">
                  <CountUpNumber
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="mt-2 text-sm text-orange-300">{metric.change}</p>
              </motion.div>
            ))}

            <motion.a
              href="#services"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/6 px-5 py-3 text-sm font-medium text-zinc-100"
            >
              View CRM Dashboard System
            </motion.a>
          </div>
        </motion.div>
      </section>

      <section id="growth" className="section-space">
        <div className="mb-8 flex max-w-[650px] flex-col gap-6">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Growth Engine
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            AI Marketing &amp; Growth System for Local Businesses
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {growthCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="card hover-card p-7"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-400/25 bg-orange-500/12 text-orange-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-4 max-w-[28ch] text-base text-zinc-300">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="section-space">
        <div className="mb-8 flex max-w-[650px] flex-col gap-6">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Transformation
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            The difference is not design. The difference is the system behind it.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card border-white/6 bg-white/[0.02] p-7 opacity-50">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs uppercase tracking-[0.28em] text-zinc-400">
              <BriefcaseBusiness className="h-4 w-4" />
              Before
            </div>
            <div className="space-y-4">
              {["Manual follow-up", "No data clarity", "Slow growth"].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/6 bg-black/20 px-4 py-4 text-lg text-zinc-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0.65 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
            className="card glow-orange relative overflow-hidden p-7"
          >
            <motion.div
              animate={{ opacity: [0.18, 0.42, 0.18] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-br from-orange-500/24 via-orange-300/10 to-transparent"
            />
            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-500/12 px-3 py-1.5 text-xs uppercase tracking-[0.28em] text-orange-200">
                <BrainCircuit className="h-4 w-4" />
                After
              </div>
              <div className="space-y-4">
                {["AI automation", "Data insights", "Scalable growth"].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-orange-400/18 bg-black/25 px-4 py-4 text-lg text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-space">
        <div className="mb-8 flex max-w-[650px] flex-col gap-6">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            FAQ
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            Common questions about AI systems for local service businesses
          </h2>
        </div>

        <div className="grid gap-6">
          {faqItems.map((item, index) => (
            <motion.article
              key={item.question}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="card p-6"
            >
              <h3 className="text-2xl font-semibold text-white">{item.question}</h3>
              <p className="mt-4 text-base text-zinc-300">{item.answer}</p>
            </motion.article>
          ))}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </section>

      <section className="section-space text-center">
        <div className="mx-auto max-w-[650px]">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Final Step
          </p>
          <h2 className="mt-6 text-5xl font-semibold text-white sm:text-6xl">
            You don’t need to stay small.
          </h2>
          <p className="mt-6 text-xl text-zinc-300">
            You just need the right system.
          </p>
          <p className="mt-4 text-xl text-zinc-300">Let’s build it.</p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <motion.a
              href="#services"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="glow-orange inline-flex min-h-12 items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500 px-6 py-3.5 text-sm font-semibold text-black"
            >
              See AI Website Demo for Local Businesses
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="#experience"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="inline-flex min-h-12 items-center rounded-full border border-white/12 bg-white/6 px-6 py-3.5 text-sm font-medium text-zinc-100"
            >
              Explore AI Voice Agent Demo
            </motion.a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="card glow-orange flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200"
                  aria-label={item.label}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
