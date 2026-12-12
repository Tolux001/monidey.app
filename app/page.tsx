import type { Metadata } from "next";
import { pageMetadata, siteConfig } from "@/lib/site";
import { Hero } from "@/components/sections/Hero";
import { Problems } from "@/components/sections/Problems";
import { Showcase } from "@/components/sections/Showcase";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { BudgetSection } from "@/components/sections/BudgetSection";
import { GoalsSection } from "@/components/sections/GoalsSection";
import { Philosophy } from "@/components/sections/Philosophy";
import { PrivacyBand } from "@/components/sections/PrivacyBand";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMetadata({
  title: "MoniDey — Smart Budgeting for Your Everyday Life",
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Showcase />
      <DashboardSection />
      <BudgetSection />
      <GoalsSection />
      <Philosophy />
      <PrivacyBand />
      <FinalCta />
    </>
  );
}
