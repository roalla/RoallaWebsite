import React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/site2027/home/Hero";
import Outcomes from "@/components/site2027/home/Outcomes";
import Approach from "@/components/site2027/home/Approach";
import Insights, { type InsightGroup } from "@/components/site2027/home/Insights";
import FeaturedService from "@/components/site2027/home/FeaturedService";
import Proof from "@/components/site2027/home/Proof";
import Partners from "@/components/site2027/home/Partners";
import Faq from "@/components/site2027/Faq";
import CtaBand from "@/components/site2027/CtaBand";
import { buildPageMetadata } from "@/lib/page-metadata";
import { homeServiceCatalogJsonLd, webPageJsonLd } from "@/lib/structured-data";
import { insightCoverImage, listedInsightCount } from "@/lib/insights";
import { EXECUTIVE_GUIDES } from "@/lib/executive-guides";
import { OUTCOME_INSIGHTS, OUTCOME_KEYS, getCopy, getOutcome, langOf } from "@/lib/site-2027";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return buildPageMetadata({
    locale,
    path: "",
    title: t("metadataTitle"),
    description: t("metadataDescription"),
  });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const tInsights = await getTranslations({ locale, namespace: "insights" });
  const lang = langOf(locale);
  const copy = getCopy(lang);

  const insightGroups: InsightGroup[] = OUTCOME_KEYS.map((key) => ({
    key,
    label: getOutcome(lang, key).title,
    items: OUTCOME_INSIGHTS[key].map((slug) => ({
      slug,
      title: tInsights(`${slug}.title`),
      summary: tInsights(`${slug}.summary`),
      cover: insightCoverImage(slug),
    })),
  }));

  return (
    <div className="s27 font-sans">
      <JsonLd
        data={[
          webPageJsonLd(locale, "", t("metadataTitle"), t("metadataDescription")),
          homeServiceCatalogJsonLd(locale),
        ]}
      />
      <Hero lang={lang} />
      <Outcomes lang={lang} />
      <Approach lang={lang} />
      <Insights
        lang={lang}
        groups={insightGroups}
        insightCount={listedInsightCount()}
        guideCount={EXECUTIVE_GUIDES.length}
      />
      <FeaturedService lang={lang} />
      <Proof lang={lang} />
      <Partners lang={lang} />
      <Faq items={copy.faq.items} title={copy.faq.title} />
      <CtaBand lang={lang} source="home_goal_form" />
    </div>
  );
}
