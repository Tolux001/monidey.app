import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { EarlyAccessForm } from "@/components/forms/EarlyAccessForm";
import { Check } from "@/components/ui/Icons";

export const metadata: Metadata = pageMetadata({
  title: "Early access — MoniDey",
  description:
    "MoniDey is in development. Join the early access list and we will contact you when the first release is ready.",
  path: "/early-access",
});

export default function EarlyAccessPage() {
  return (
    <>
      <PageHero
        tone="navy"
        eyebrow="Early access"
        title="Be part of the first group."
        lede="MoniDey is in development. Tell us how you manage money today, and we will contact you when early access opens."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/early-access", label: "Early access" },
        ]}
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="form-card">
            <h2 className="display-3" style={{ marginBottom: "0.4rem" }}>
              Request early access
            </h2>
            <p className="body-sm" style={{ marginBottom: "1.25rem" }}>
              Two details and one question. That is all we need for now.
            </p>
            <EarlyAccessForm />
          </div>

          <aside className="aside-stack" aria-label="About early access">
            <div className="info-card">
              <h3>What early access means</h3>
              <ul>
                <li>
                  <Check /> There is no app to download today.
                </li>
                <li>
                  <Check /> You will hear from us before the public release.
                </li>
                <li>
                  <Check /> Your details are stored for this purpose only.
                </li>
                <li>
                  <Check /> You can ask us to remove your details at any time.
                </li>
              </ul>
            </div>

            <div className="info-card info-card--navy">
              <h3>What we are building</h3>
              <p>
                A clear dashboard, honest cash flow, monthly category budgets and savings goals
                with a visible target. Read the product walkthrough for the exact state of each
                part.
              </p>
              <p style={{ marginTop: "0.9rem" }}>
                <Link href="/features" className="link-arrow" style={{ color: "var(--mint-300)", borderColor: "rgba(166,240,216,0.35)" }}>
                  See what is ready
                </Link>
              </p>
            </div>

            <div className="info-card">
              <h3>A note on privacy</h3>
              <p>
                We ask for a name and an email address. Do not add bank details or account
                numbers to this form. The{" "}
                <Link href="/privacy" style={{ color: "var(--accent)", textDecoration: "underline" }}>
                  privacy draft
                </Link>{" "}
                explains how details are intended to be handled.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
