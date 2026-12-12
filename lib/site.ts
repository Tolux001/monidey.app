import type { Metadata } from "next";

export const siteConfig = {
  name: "MoniDey",
  tagline: "Smart budgeting for your everyday life.",
  description:
    "Understand your spending, manage your budgets and make meaningful progress toward your financial goals with MoniDey.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true",
  locale: "en_NG",
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Features", href: "/features" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { label: "Features", href: "/features" },
      { label: "Dashboard", href: "/features#dashboard" },
      { label: "Budgeting", href: "/features#budgets" },
      { label: "Goals", href: "/features#goals" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About MoniDey", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Early access", href: "/early-access" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy (draft)", href: "/privacy" },
      { label: "Terms (draft)", href: "/terms" },
    ],
  },
];

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export function pageMetadata({ title, description, path, noIndex }: PageMetaInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const shouldIndex = siteConfig.indexable && !noIndex;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url,
      locale: siteConfig.locale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: shouldIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

export const currency = (value: number) =>
  `₦${value.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;
