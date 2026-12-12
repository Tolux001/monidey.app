import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { LegalShell, Placeholder, type LegalSection } from "@/components/legal/LegalShell";

export const metadata: Metadata = pageMetadata({
  title: "Privacy (draft) — MoniDey",
  description:
    "A draft privacy document for MoniDey. It describes intended data practices and requires professional review before launch.",
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About this draft",
    body: (
      <>
        <p>
          This document is a draft. It describes how MoniDey intends to handle personal
          information when the product launches. It is not a final policy, it is not legal advice,
          and it has not been reviewed by a qualified professional.
        </p>
        <p>
          We publish the draft early so people can see the intended approach before they share
          anything with us. Wording will change as the product and the review progress.
        </p>
        <div className="doc-callout">
          <p>
            Questions about this draft can be sent through the{" "}
            <Link href="/contact">contact form</Link>.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "who",
    title: "Who is responsible",
    body: (
      <>
        <p>
          MoniDey is a personal finance application in development. The legal entity that will
          operate the service, its registration details and its registered address are not yet
          published.
        </p>
        <p>
          Legal entity: <Placeholder>to be supplied by the owner</Placeholder>. Registered office:{" "}
          <Placeholder>to be supplied by the owner</Placeholder>. Jurisdiction of operation:{" "}
          <Placeholder>to be confirmed</Placeholder>.
        </p>
        <p>
          The first market for the product is Nigeria. Applicable data protection law will be
          identified and reviewed before launch.
        </p>
      </>
    ),
  },
  {
    id: "data",
    title: "Information the app handles",
    body: (
      <>
        <p>The current design handles three groups of information:</p>
        <ul>
          <li>
            <strong>Account details.</strong> Your name, email address and the sign-in details you
            provide.
          </li>
          <li>
            <strong>Financial records you add.</strong> Transactions, categories, monthly budgets,
            savings goals and the amounts you record.
          </li>
          <li>
            <strong>Product settings.</strong> Preferences needed to show your records correctly.
          </li>
        </ul>
        <p>
          MoniDey does not ask for your bank password, card PIN or online banking credentials. The
          product is designed for records you enter yourself. It does not collect your contacts,
          your photos or your location for advertising.
        </p>
        <p>
          This site also records the details you send through the contact and early access forms.
        </p>
      </>
    ),
  },
  {
    id: "why",
    title: "Why information is used",
    body: (
      <>
        <ul>
          <li>To create and run your account.</li>
          <li>To show your own transactions, budgets and goals back to you.</li>
          <li>To answer messages and requests that you send to us.</li>
          <li>To keep the service working, reliable and free of abuse.</li>
          <li>To meet legal duties that apply to the operator.</li>
        </ul>
        <p>
          MoniDey is not designed around advertising. Your financial records are not intended to be
          used to build advertising profiles or sold to data brokers.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "When information is shared",
    body: (
      <>
        <p>Under the current design, information is shared only in these situations:</p>
        <ul>
          <li>
            <strong>Service providers.</strong> Companies that host the service or deliver email
            and support messages, working under contract for MoniDey.
          </li>
          <li>
            <strong>Legal requirements.</strong> Where a valid legal request or duty requires it.
          </li>
          <li>
            <strong>With your direction.</strong> Where you ask us to share something.
          </li>
        </ul>
        <p>
          The confirmed list of providers is: <Placeholder>to be supplied before launch</Placeholder>
          . No provider is named here until an agreement exists.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long information is kept",
    body: (
      <>
        <p>
          Account details and the records you add are intended to be kept while your account is
          open, so the product can show your history.
        </p>
        <p>
          If you delete your account, the current intention is to remove your personal details and
          financial records, except where a legal duty requires them to be kept longer. The exact
          deletion period is{" "}
          <Placeholder>to be confirmed by the owner and reviewed</Placeholder>.
        </p>
        <p>Form messages sent through this site are kept only as long as needed to respond.</p>
      </>
    ),
  },
  {
    id: "choices",
    title: "Your choices",
    body: (
      <>
        <p>You can ask to:</p>
        <ul>
          <li>See the information held about you.</li>
          <li>Correct details that are wrong.</li>
          <li>Delete your account and its records.</li>
          <li>Withdraw consent where consent is the basis for processing.</li>
          <li>Object to a use you are not comfortable with.</li>
        </ul>
        <p>
          How these requests will be handled, and the legal grounds relied on, will be confirmed
          before launch. The framework expected to apply is the Nigeria Data Protection Act 2023,
          subject to review.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security and what we do not claim",
    body: (
      <>
        <p>
          This draft does not claim encryption standards, independent certifications, audits or
          regulatory approval. Those claims will appear here only when they are true and can be
          shown.
        </p>
        <p>
          The design intent is straightforward: limit access to personal records, keep the surface
          of the product small, and describe what is in place. Confirmed controls for this public
          site and the application are{" "}
          <Placeholder>to be supplied by the owner</Placeholder>.
        </p>
        <p>
          No system is perfectly secure. If a security incident affects your information, the
          operator will notify affected people as required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        MoniDey is intended for adults who manage their own money. The service is not designed for
        children, and accounts for people under 18 are not part of the current plan.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this document",
    body: (
      <p>
        This draft will change. A dated version will be published when the policy is reviewed and
        approved. Material changes will be described in plain language on this page.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <p>
          A privacy contact address will be published before launch:{" "}
          <Placeholder>to be supplied by the owner</Placeholder>. Until then, use the{" "}
          <Link href="/contact">contact form</Link> and say that your message is about privacy.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Privacy (draft)"
      lede="How MoniDey intends to handle personal information. This is a working draft, published before launch so the approach is visible."
      updated="December 2026"
      version="0.1"
      sections={sections}
    />
  );
}
