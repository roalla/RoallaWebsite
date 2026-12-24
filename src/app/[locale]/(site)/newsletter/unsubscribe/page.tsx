import type { Metadata } from "next";
import PageHero from "@/components/site2027/PageHero";
import NewsletterUnsubscribeForm from "@/components/site2027/NewsletterUnsubscribeForm";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ email?: string | string[]; token?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "fr" ? "Se désabonner des perspectives | ROALLA" : "Unsubscribe from insights | ROALLA",
    robots: { index: false, follow: false },
  };
}

export default async function NewsletterUnsubscribePage({ params, searchParams }: Props) {
  const { locale } = await params;
  const query = await searchParams;
  const fr = locale === "fr";
  const email = typeof query.email === "string" ? query.email : "";
  const token = typeof query.token === "string" ? query.token : "";

  return (
    <div className="page-shell">
      <PageHero
        compact
        eyebrow={fr ? "Perspectives ROALLA" : "ROALLA insights"}
        title={fr ? "Se désabonner" : "Unsubscribe"}
        lead={
          <p>
            {fr
              ? "Confirmez ci-dessous pour ne plus recevoir les courriels de perspectives ROALLA."
              : "Confirm below to stop receiving ROALLA insights emails."}
          </p>
        }
      />
      <div className="mx-auto max-w-2xl px-5 py-12 lg:py-16">
        <NewsletterUnsubscribeForm email={email} token={token} locale={fr ? "fr" : "en"} />
      </div>
    </div>
  );
}
