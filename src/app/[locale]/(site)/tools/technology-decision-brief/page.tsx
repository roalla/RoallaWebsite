import type { Metadata } from "next";
import TechnologyDecisionBrief from "@/components/tools/TechnologyDecisionBrief";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getTechnologyAdvisoryCopy } from "@/lib/technology-advisory-content";
import { getTranslations } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    from?: string;
    criteria?: string;
    portfolio?: string;
    need?: string;
    audience?: string;
    selected_problem?: string;
  }>;
};

const standardKeys = [
  "standard1",
  "standard2",
  "standard3",
  "standard4",
  "standard5",
  "standard6",
  "standard7",
  "standard8",
] as const;

const portfolioKeys = [
  "security",
  "unified_communications",
  "conversational_ai",
  "cloud",
  "managed_services",
  "infrastructure",
  "connectivity",
  "applications",
  "solution_sourcing",
] as const;

const audienceKeys = ["mid_market", "multi_site", "operations_heavy"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({
    locale,
    path: "/tools/technology-decision-brief",
    title: locale === "fr" ? "Fiche de décision technologique | ROALLA" : "Technology Decision Brief | ROALLA",
    description:
      locale === "fr"
        ? "Clarifiez les exigences, les risques et les priorités avant de choisir une solution technologique."
        : "Clarify requirements, risks, and priorities before selecting a technology solution.",
  });
}

export default async function Page({ params, searchParams }: Props) {
  const { locale } = await params;
  const query = await searchParams;
  const fr = locale === "fr";
  let evaluationCriteria: string[] = [];
  let advisoryContext: string | undefined;
  if (query.from === "technology-advisory") {
    const { advisorNeeds, categories } = getTechnologyAdvisoryCopy(locale).journeys;
    advisoryContext = [...advisorNeeds, ...categories].find((item) => item.id === query.selected_problem)?.label;
  }

  if (query.from === "partners-evaluation" && query.criteria) {
    const t = await getTranslations({ locale, namespace: "partnersPlatforms" });
    const selected = new Set(
      query.criteria
        .split(",")
        .map((key) => key.trim())
        .filter(Boolean),
    );
    evaluationCriteria = standardKeys.filter((key) => selected.has(key)).map((key) => t(key));
  }

  if (query.from === "partners-directory") {
    const t = await getTranslations({ locale, namespace: "partnersPlatforms" });
    const portfolio = portfolioKeys.find((key) => key === query.portfolio);
    if (portfolio) evaluationCriteria.push(t(`portfolio_${portfolio}`));
    const audience = audienceKeys.find((key) => key === query.audience);
    if (audience) evaluationCriteria.push(t(`audience_${audience}`));
    if (query.need?.trim()) evaluationCriteria.push(query.need.trim().slice(0, 80));
  }

  return (
    <div className="page-shell">
      <div className="container mx-auto px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <header className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-primary-dark">
            {fr ? "Fiche gratuite" : "Free decision brief"}
          </p>
          <h1 className="mt-4 text-4xl font-serif font-bold text-slate-950 md:text-5xl">
            {fr
              ? "Prenez une décision technologique fondée sur vos besoins."
              : "Make a technology decision based on your needs."}
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-700">
            {fr
              ? "Choisissez votre contexte. Vous obtiendrez des priorités de décision, un processus adapté et un PDF de marque—avant de parler aux fournisseurs."
              : "Choose your context. You will get decision priorities, a tailored process, and a branded PDF—before you speak with providers."}
          </p>
        </header>
        <div className="mx-auto mt-10 max-w-6xl">
          <TechnologyDecisionBrief locale={locale} evaluationCriteria={evaluationCriteria} advisoryContext={advisoryContext} />
        </div>
      </div>
    </div>
  );
}
