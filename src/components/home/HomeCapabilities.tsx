"use client";

import { useState } from "react";
import type { ComponentProps } from "react";
import { ArrowRight, ChevronDown, Code2, Compass, Handshake } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { trackAnalyticsEvent } from "@/lib/analytics";

type Capability = readonly [key: string, href: ComponentProps<typeof Link>["href"] | null];

const pillars = {
  advisory: {
    icon: Compass,
    categories: [
      ["decisions", [["strategy", "/services/technology-advisory"], ["architecture", "/services/technology-advisory"], ["procurement", "/services/technology-advisory"]]],
      ["modernize", [["telecom", "/services/unified-communications-contact-centres-ai-employees"], ["contactCentres", "/services/unified-communications-contact-centres-ai-employees"], ["cloud", "/services/technology-advisory"], ["transformation", "/services/business-advisory"]]],
      ["future", [["security", "/services/security-risk-compliance"], ["aiReadiness", "/services/ai-agents"], ["resilience", "/services/security-risk-compliance"]]],
    ],
  },
  commercialization: {
    icon: Handshake,
    categories: [
      ["market", [["product", "/services/digital-products"], ["markets", null], ["goToMarket", null]]],
      ["relationships", [["enablement", null], ["ecosystem", "/partners"], ["carriers", null]]],
      ["prove", [["validation", "/partners/evaluation-standard"], ["proof", null], ["integration", "/services/automation"]]],
    ],
  },
  engineering: {
    icon: Code2,
    categories: [
      ["products", [["apps", "/services/digital-products"], ["saas", "/services/digital-products"], ["portals", "/services/digital-products"]]],
      ["connect", [["agents", "/services/ai-agents"], ["automation", "/services/automation"], ["api", "/services/automation"]]],
      ["presence", [["websites", "/services/digital"], ["search", "/services/search-ai-visibility"], ["visibility", "/services/search-ai-visibility"]]],
    ],
  },
} as const;

type PillarKey = keyof typeof pillars;

export default function HomeCapabilities({ locale }: { locale: "en" | "fr" }) {
  const t = useTranslations("home.positioning");
  const [expandedPillar, setExpandedPillar] = useState<PillarKey | null>(null);

  const togglePillar = (pillar: PillarKey) => {
    const willExpand = expandedPillar !== pillar;
    setExpandedPillar(willExpand ? pillar : null);
    if (willExpand) {
      trackAnalyticsEvent("home_capability_pillar_expand", { pillar, locale });
    }
  };

  return (
    <section id="capabilities" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 sm:px-10 sm:py-16 lg:px-12" aria-labelledby="capabilities-title">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">{t("capabilitiesEyebrow")}</p>
        <h2 id="capabilities-title" className="mt-3 font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{t("capabilitiesTitle")}</h2>
        <p className="mt-4 text-base leading-7 text-slate-600">{t("capabilitiesIntro")}</p>
      </div>

      <div className="mt-8 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
        {(Object.entries(pillars) as [PillarKey, (typeof pillars)[PillarKey]][]).map(([pillar, config]) => {
          const Icon = config.icon;
          const isExpanded = expandedPillar === pillar;
          const panelId = `capability-panel-${pillar}`;

          return (
            <article key={pillar} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-colors duration-300 hover:border-primary/60 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-cyan-700">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase leading-5 tracking-[0.12em] text-slate-600">{t(`pillars.${pillar}.title`)}</p>
              <h3 className="mt-2 font-serif text-2xl font-bold leading-tight text-slate-950">{t(`pillars.${pillar}.headline`)}</h3>
              <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">{t(`pillars.${pillar}.description`)}</p>

              <ul className="mt-5 space-y-2.5 text-sm font-semibold text-slate-800">
                {config.categories.map(([category]) => (
                  <li key={category} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {t(`pillars.${pillar}.categories.${category}`)}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => togglePillar(pillar)}
                  className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-slate-300 px-4 py-2.5 text-left text-sm font-bold text-slate-900 transition hover:border-primary hover:bg-primary/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>{isExpanded ? t("collapseLabel") : t("exploreLabel")}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-cyan-700 transition-transform duration-300 motion-reduce:transition-none ${isExpanded ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </div>

              <div
                id={panelId}
                aria-hidden={!isExpanded}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isExpanded ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="space-y-6 border-t border-slate-200 pt-6 mt-6">
                    {config.categories.map(([category, capabilities]) => (
                      <div key={category}>
                        <h4 className="text-sm font-bold text-slate-950">{t(`pillars.${pillar}.categories.${category}`)}</h4>
                        <ul className="mt-3 space-y-2.5 text-sm leading-6 text-slate-700">
                          {(capabilities as readonly Capability[]).map(([capability, href]) => (
                            <li key={capability}>
                              {href ? (
                                <Link
                                  href={href}
                                  tabIndex={isExpanded ? undefined : -1}
                                  onClick={() => trackAnalyticsEvent("home_capability_link_click", { pillar, capability, destination: String(href), locale })}
                                  className="inline-flex items-start gap-2 font-semibold text-cyan-800 underline decoration-cyan-700/40 underline-offset-4 hover:text-cyan-950 focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                  {t(`pillars.${pillar}.items.${capability}`)}
                                </Link>
                              ) : (
                                t(`pillars.${pillar}.items.${capability}`)
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-primary/30 bg-primary/[0.07] p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <h3 className="text-lg font-bold text-slate-950">{t("capabilitiesCtaTitle")}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{t("capabilitiesCtaBody")}</p>
        </div>
        <Link
          href={{ pathname: "/contact", query: { intent: "unsure", quick: "outcome", from_page: "/", conversion_source: "home_capabilities_unsure" } }}
          onClick={() => trackAnalyticsEvent("home_capability_cta_click", { location: "home_capabilities", locale })}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
        >
          {t("capabilitiesCtaLink")}<ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
