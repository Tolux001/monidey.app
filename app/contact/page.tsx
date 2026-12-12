import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Check, Info } from "@/components/ui/Icons";

export const metadata: Metadata = pageMetadata({
  title: "Contact — MoniDey",
  description:
    "Send a message to the MoniDey team about early access, product feedback or a partnership. The form is validated and recorded on our server.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you think."
        lede="Questions about MoniDey, early access or a partnership? Send a message. It goes to the team that builds the product."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="form-card">
            <h2 className="display-3" style={{ marginBottom: "0.4rem" }}>
              Send a message
            </h2>
            <p className="body-sm" style={{ marginBottom: "1.25rem" }}>
              All fields are checked before sending. We store your name, email and message so we
              can reply.
            </p>
            <ContactForm />
          </div>

          <aside className="aside-stack" aria-label="Contact information">
            <div className="info-card">
              <h3>Before you write</h3>
              <ul>
                <li>
                  <Check /> Do not send bank details, card numbers, PINs or passwords.
                </li>
                <li>
                  <Check /> For early access, the dedicated form is faster.
                </li>
                <li>
                  <Check /> Product feedback is welcome, including what feels unclear.
                </li>
              </ul>
              <p style={{ marginTop: "0.9rem" }}>
                <Link className="link-arrow" href="/early-access">
                  Request early access
                </Link>
              </p>
            </div>

            <div className="info-card info-card--navy">
              <h3>Contact details</h3>
              <p>
                MoniDey is in development. A public contact address and confirmed company details
                will be published on this page before launch. We will not invent an address to
                fill the space.
              </p>
              <dl className="detail-list">
                <div>
                  <span>Public email</span>
                  <strong>To be supplied</strong>
                </div>
                <div>
                  <span>Company</span>
                  <strong>To be supplied</strong>
                </div>
                <div>
                  <span>Reply time</span>
                  <strong>As soon as we can</strong>
                </div>
              </dl>
            </div>

            <div className="info-card" style={{ display: "flex", gap: "0.7rem" }}>
              <Info width={16} height={16} style={{ flex: "none", marginTop: "0.2rem", color: "var(--accent)" }} />
              <p>
                This site stores form messages on the server. Email delivery is connected only
                when the owner adds a provider.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
