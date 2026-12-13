import React from "react";
import { expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import { fireEvent, render, screen, within } from "@testing-library/react";
import OutcomeServiceLanding from "@/components/services/OutcomeServiceLanding";
import { serviceLandingContent } from "@/lib/service-landing-content";
import { getServiceActionBand } from "@/lib/service-action-tiles";

declare const jest: typeof import("@jest/globals").jest;

jest.mock("@/components/hero/RouteCinematicHero", () => () => null);
jest.mock("@/components/motion/Reveal", () => ({ children }: { children: React.ReactNode }) => <div>{children}</div>);
jest.mock("@/i18n/navigation", () => ({
  Link: ({ href, ...props }: Omit<React.ComponentProps<"a">, "href"> & {
    href: string | { pathname: string; query?: Record<string, string> };
  }) => <a href={typeof href === "string" ? href : `${href.pathname}?${new URLSearchParams(href.query)}`} {...props} />,
}));

it.each(["en", "fr"] as const)("keeps a single Discovery path on the %s landing", (lang) => {
  const c = serviceLandingContent[lang]["digital-products"];
  render(<OutcomeServiceLanding service="digital-products" locale={lang} content={c} />);
  const hero = within(screen.getByRole("banner"));
  const primary = lang === "en" ? "Start Digital Product Discovery" : "Lancer la découverte de produit numérique";
  expect(hero.getByRole("link", { name: primary })).toHaveAttribute("href", expect.stringContaining("/digital-product-discovery?"));
  expect(hero.getByRole("link", { name: c.cta })).toHaveAttribute("href", "/contact");
  expect(hero.getByRole("link", { name: c.sibling!.label })).toHaveAttribute("href", "/services/digital");

  const proof = screen.getByRole("link", { name: c.proof.label });
  const tiles = screen.getByTestId("service-action-tiles");
  expect(proof.compareDocumentPosition(tiles) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(screen.queryByTestId("service-evidence-band")).not.toBeInTheDocument();
  const website = getServiceActionBand("digital-products").tiles.find(tile => tile.id === "website-estimate")!;
  fireEvent.click(within(tiles).getByRole("button", { name: new RegExp(website.label[lang]) }));
  expect(within(tiles).getByRole("link", { name: website.cta[lang] })).toHaveAttribute("href", expect.stringContaining("/website-estimate?"));
  expect(screen.getAllByRole("link").filter(link => link.getAttribute("href")?.startsWith("/website-estimate"))).toHaveLength(1);

  expect(screen.getByRole("link", { name: c.starter.cta })).toHaveAttribute("href", expect.stringContaining("/digital-product-discovery?"));
  c.packages.forEach((pkg, index) => {
    const href = screen.getByRole("link", { name: pkg.action!.label }).getAttribute("href")!;
    const url = new URL(href, "https://example.test");
    expect(url.pathname).toBe(["/digital-product-discovery", "/contact", "/services/managed-optimization"][index]);
    if (url.pathname === "/contact") expect(url.searchParams.get("goal")).toBe(pkg.name);
  });
  const closing = screen.getByRole("heading", { name: c.finalTitle }).closest("section")!;
  expect(within(closing).getByRole("link", { name: primary })).toHaveAttribute("href", expect.stringContaining("/digital-product-discovery?"));
  expect(closing.compareDocumentPosition(screen.getByRole("navigation")) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});
