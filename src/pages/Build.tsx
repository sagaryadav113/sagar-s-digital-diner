import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Github,
  Mail,
  MessageCircle,
} from "lucide-react";
import { HeroBackgroundArt } from "@/components/HeroBackgroundArt";
import { Reveal } from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buildServiceMailtoUrl, buildWhatsAppUrl } from "@/lib/serviceConfig";

interface PricingTier {
  name: string;
  price: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Fill an easy Form",
    detail: "Give your details that you want to show off",
  },
  {
    num: "02",
    title: "Live Preview in 24–48h",
    detail: "Review your interactive site on mobile & desktop before final sign-off.",
  },
  {
    num: "03",
    title: "Launch & Share",
    detail: "Go live on .vercel.app or your custom domain with zero hosting fees.",
  },
];

const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    price: "₹999",
    tagline: "Clean academic or developer presence ready for applications.",
    features: [
      "Single-page responsive portfolio (About, Projects, Skills, Contact)",
      "Free .vercel.app hosting setup",
      "1–2 day delivery",
      "2 free revision included",
    ],
    ctaLabel: "Book Starter",
  },
  {
    name: "Standard",
    price: "₹1,499",
    tagline: "Built for fellowship reviewers, lab PIs, and tech recruiters.",
    popular: true,
    features: [
      "Everything in Starter",
      "Experience & Interactive Certificates Lightbox",
      "Built-in Live Resume with 1-Click Save PDF",
      "Choice of 4 color themes",
      "Google Search SEO setup",
      "24-hour delivery",
      "4 revisions included",
    ],
    ctaLabel: "Book Standard",
  },
  {
    name: "Pro Identity",
    price: "₹2,499",
    tagline: "Custom personal brand with priority turnaround & domain setup.",
    features: [
      "Everything in Standard",
      "Custom color palette & minimalist monogram",
      "Custom .in / .com domain connection (domain fee paid directly by client)",
      "Priority 24-hour delivery",
      "14 days of free post-launch edits",
    ],
    ctaLabel: "Book Pro Identity",
  },
];

const FAQ_ITEMS = [
  {
    id: "payment",
    question: "How does payment work?",
    answer:
      "50% UPI advance to start your build, and the remaining 50% only after you review and approve your live preview link.",
  },
  {
    id: "hosting",
    question: "Are there any recurring monthly hosting fees?",
    answer:
      "Zero recurring hosting fees. Your portfolio is deployed on Vercel's free tier, so it stays fast and online at ₹0/month. If you choose a custom .in or .com domain on Pro Identity, you pay the domain registrar directly at renewal.",
  },
  {
    id: "ownership",
    question: "Do I own the code and my custom domain?",
    answer:
      "Yes — 100% client ownership. You get full access to your source code repository and your custom domain remains registered in your own name.",
  },
  {
    id: "materials",
    question: "What do I need to share to get started?",
    answer:
      "You just need to fill a simple form where we collect your latest CV/resume (PDF or Doc), a headshot (optional), links to your projects/publications/GitHub, and any certificate photos you'd like featured in the lightbox.",
  },
];

const Build = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] selection:bg-[#E8F0EC] selection:text-[#174D3A]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E5E2DC] bg-[#FAF9F6]/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-sm font-bold tracking-[0.08em] text-[#111111] uppercase"
          >
            <img
              src="/images/sagar-logo.png"
              alt="Sagar logo"
              className="h-6 w-auto object-contain"
            />
            <span>SAGAR YADAV</span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#555555] transition-colors hover:text-[#174D3A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>

            <a
              href="https://github.com/sagaryadav113"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 text-sm font-medium text-[#111111] transition-colors hover:text-[#174D3A] sm:inline-flex"
              aria-label="Sagar Yadav on GitHub"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5E2DC] bg-[#F2EAE0]">
        <HeroBackgroundArt />
        <div className="relative mx-auto max-w-[1280px] px-6 py-14 sm:px-10 sm:py-16 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[46px]">
              Get Your Portfolio to Places, Not Just Your Folder
            </h1>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.7] text-[#444444]">
              A clean, editorial personal website designed for reviewers, PIs,
              tech recruiters —with your research, certificates, and live PDF CV
              in one shareable link.
            </p>
          </div>

          {/* 3-Step Process Strip */}
          <div className="mt-10 grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-[#E5E2DC] bg-white/90 p-4 backdrop-blur-sm"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#174D3A]">
                    {step.num}
                  </span>
                  <span className="text-[#CFCBC2]" aria-hidden="true">
                    —
                  </span>
                  <h2 className="text-[13.5px] font-bold tracking-[0.02em] text-[#111111]">
                    {step.title}
                  </h2>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#555555]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        {/* 01 — PLANS & PRICING */}
        <section
          id="pricing"
          aria-labelledby="pricing-heading"
          className="py-12"
        >
          <div className="mb-6 flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#174D3A]">
              01
            </span>
            <span className="text-[#CFCBC2]" aria-hidden="true">
              —
            </span>
            <h2
              id="pricing-heading"
              className="text-[15px] font-bold tracking-[0.06em] text-[#111111] uppercase"
            >
              Plans &amp; Pricing
            </h2>
          </div>

          <Reveal>
            {/* Floating Market Rate Screenshot + Value Proposition */}
            <div className="mb-8 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#E5E2DC] bg-white p-5 shadow-sm sm:p-6 md:grid-cols-[300px_1fr] lg:gap-8">
              <div className="mx-auto flex w-full max-w-[300px] flex-col gap-2.5">
                {/* 4 AI Logos Consensus Strip */}
                <div className="flex flex-col items-center gap-1.5 rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-2">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {/* ChatGPT */}
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#111111]">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#10A37F]" fill="currentColor" aria-hidden="true">
                        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .4-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.5 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.84 2.79a4.5 4.5 0 0 1-6.13-1.64ZM2.34 7.9a4.48 4.48 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4 14.01A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.86-5.84-3.38 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.69 8.1v-5.67a.79.79 0 0 0-.39-.68Zm2.01-3.02-.14-.08-4.78-2.76a.78.78 0 0 0-.78 0L9.41 9.27V6.94a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.65ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.4.68v6.72Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
                      </svg>
                      <span>ChatGPT</span>
                    </span>

                    {/* Claude */}
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#111111]">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#D97757]" fill="currentColor" aria-hidden="true">
                        <path d="M12 2l1.65 6.35L20 7.2l-4.4 4.8L20 16.8l-6.35-1.15L12 22l-1.65-6.35L4 16.8l4.4-4.8L4 7.2l6.35 1.15L12 2z" />
                      </svg>
                      <span>Claude</span>
                    </span>

                    {/* Gemini */}
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#111111]">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#4285F4]" fill="currentColor" aria-hidden="true">
                        <path d="M12 2C12 7.52 16.48 12 22 12C16.48 12 12 16.48 12 22C12 16.48 7.52 12 2 12C7.52 12 12 7.52 12 2Z" />
                      </svg>
                      <span>Gemini</span>
                    </span>

                    {/* Grok */}
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#111111]">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="8.5" />
                        <path d="M7.5 16.5L17 7" />
                      </svg>
                      <span>Grok</span>
                    </span>
                  </div>
                  <p className="text-[10.5px] font-medium text-[#555555]">
                    Same answer across all 4 AI models
                  </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-1.5 shadow-sm">
                  <img
                    src="/images/market-rate-proof.jpg"
                    alt="Typical cost of an SEO-optimized personal portfolio website in India: ₹8,000–₹40,000 from freelancers and ₹40,000–₹80,000+ from agencies"
                    className="w-full rounded-lg object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="space-y-3.5">
                <span className="inline-flex items-center rounded-full bg-[#E8F0EC] px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-[#174D3A] uppercase">
                  Save 85%+ vs. Market Rates
                </span>
                <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#111111] sm:text-[26px]">
                  Agency-grade portfolio. Student-friendly pricing.
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#555555]">
                  Freelancers and agencies routinely quote{" "}
                  <strong className="font-semibold text-[#111111]">
                    ₹8,000–₹80,000+
                  </strong>{" "}
                  for an SEO-optimized portfolio. You get the exact same clean
                  editorial design, Google Search SEO, interactive certificates,
                  and a live PDF CV—without the agency markup.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-3.5 py-2">
                    <p className="text-[10.5px] font-medium text-[#777777] uppercase">
                      Market Rate
                    </p>
                    <p className="text-[14px] font-semibold text-[#888888] line-through">
                      ₹8,000 – ₹80,000+
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#174D3A]/30 bg-[#E8F0EC]/60 px-3.5 py-2">
                    <p className="text-[10.5px] font-semibold text-[#174D3A] uppercase">
                      Here, Starting At
                    </p>
                    <p className="text-[16px] font-bold text-[#111111]">
                      ₹999
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-3.5 py-2">
                    <p className="text-[10.5px] font-medium text-[#777777] uppercase">
                      Monthly Hosting
                    </p>
                    <p className="text-[14px] font-bold text-[#174D3A]">
                      ₹0 / month
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {PRICING_TIERS.map((tier) => {
                const whatsappHref = buildWhatsAppUrl(
                  `Hi Sagar! I'd like to book the ${tier.name} (${tier.price}) portfolio package.`
                );
                const emailHref = buildServiceMailtoUrl(
                  `Portfolio Build — ${tier.name} (${tier.price})`,
                  `Hi Sagar,\n\nI'd like to book the ${tier.name} (${tier.price}) portfolio package.\n\nHere are my details:\n- Name:\n- Current role / university:\n- Links (LinkedIn / GitHub / CV):\n`
                );

                return (
                  <article
                    key={tier.name}
                    className={`flex flex-col rounded-xl border bg-white p-6 transition-colors ${tier.popular
                      ? "border-[#174D3A] shadow-sm ring-1 ring-[#174D3A]/15"
                      : "border-[#E5E2DC] hover:border-[#CFCBC2]"
                      }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[16px] font-bold tracking-tight text-[#111111]">
                          {tier.name}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-[1.5] text-[#555555]">
                          {tier.tagline}
                        </p>
                      </div>
                      {tier.popular && (
                        <span className="shrink-0 rounded-full bg-[#E8F0EC] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#174D3A]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div className="mt-5 border-b border-[#E5E2DC] pb-4">
                      <span className="text-[32px] font-bold tracking-[-0.03em] text-[#111111]">
                        {tier.price}
                      </span>
                      <span className="ml-1.5 text-[12px] font-medium text-[#555555]">
                        one-time
                      </span>
                    </div>

                    <ul className="mt-5 flex-1 space-y-2.5 text-[13px] leading-[1.5] text-[#444444]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-col gap-2.5 pt-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors ${tier.popular
                          ? "bg-[#174D3A] text-white hover:bg-[#111111]"
                          : "bg-[#111111] text-white hover:bg-[#174D3A]"
                          }`}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{tier.ctaLabel} on WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <a
                        href={emailHref}
                        className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-4 text-[12.5px] font-medium text-[#555555] transition-colors hover:border-[#174D3A] hover:text-[#174D3A]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Or contact via Email</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* 02 — TERMS & FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="border-t border-[#E5E2DC] py-12"
        >
          <div className="mb-6 flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#174D3A]">
              02
            </span>
            <span className="text-[#CFCBC2]" aria-hidden="true">
              —
            </span>
            <h2
              id="faq-heading"
              className="text-[15px] font-bold tracking-[0.06em] text-[#111111] uppercase"
            >
              Terms &amp; FAQ
            </h2>
          </div>

          <Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* Compact Terms Summary */}
              <div className="rounded-xl border border-[#E5E2DC] bg-white p-5">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#174D3A] uppercase">
                  Key Terms
                </p>
                <ul className="mt-3 space-y-2.5 text-[13px] leading-[1.55] text-[#555555]">
                  <li>
                    <strong className="text-[#111111]">50 / 50 Payment:</strong>{" "}
                    50% UPI advance, 50% after live preview approval.
                  </li>
                  <li>
                    <strong className="text-[#111111]">Zero Hosting Fees:</strong>{" "}
                    Deployed on Vercel with ₹0/month recurring hosting.
                  </li>
                  <li>
                    <strong className="text-[#111111]">100% Ownership:</strong>{" "}
                    Full ownership of your source code and custom domain.
                  </li>
                </ul>
              </div>

              {/* FAQ Accordion */}
              <div className="rounded-xl border border-[#E5E2DC] bg-white px-5 py-2 md:col-span-2">
                <Accordion type="single" collapsible defaultValue="payment">
                  {FAQ_ITEMS.map((item, idx) => (
                    <AccordionItem
                      key={item.id}
                      value={item.id}
                      className={
                        idx === FAQ_ITEMS.length - 1
                          ? "border-b-0"
                          : "border-[#E5E2DC]"
                      }
                    >
                      <AccordionTrigger className="py-3.5 text-left text-[13.5px] font-semibold text-[#111111] hover:text-[#174D3A] hover:no-underline">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-[13px] leading-[1.6] text-[#555555]">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E2DC]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-6 py-6 text-[13px] text-[#555555] sm:flex-row sm:px-10 lg:px-12">
          <span>© 2026 Sagar Yadav</span>
          <span>webwithsagar.in</span>
        </div>
      </footer>
    </div>
  );
};

export default Build;
