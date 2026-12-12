import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { LegalShell, Placeholder, type LegalSection } from "@/components/legal/LegalShell";

export const metadata: Metadata = pageMetadata({
  title: "Terms (draft) — MoniDey",
  description:
    "Draft terms for the MoniDey website and product. This is working content that requires professional review before launch.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms are a draft for the MoniDey website and the MoniDey application. They are
          not final, they are not legal advice, and they have not been reviewed by a qualified
          professional.
        </p>
        <p>
          They will be replaced by approved terms before the product is offered publicly. Nothing
          on this page creates a binding commercial commitment.
        </p>
      </>
    ),
  },
  {
    id: "who",
    title: "Who operates MoniDey",
    body: (
      <>
        <p>
          The operator of MoniDey and this website is{" "}
          <Placeholder>legal entity to be supplied</Placeholder>, with its registered office at{" "}
          <Placeholder>address to be supplied</Placeholder>.
        </p>
        <p>
          No company registration number, regulatory status or licence is claimed on this site.
        </p>
      </>
    ),
  },
  {
    id: "site",
    title: "Using this website",
    body: (
      <>
        <p>
          You may read this website and use its forms for their intended purpose. Please do not
          attempt to disrupt the site, submit unlawful content, or use the forms to send another
          person&apos;s details without their permission.
        </p>
        <p>
          The site is provided as it is. Content may change without notice while the product is in
          development.
        </p>
      </>
    ),
  },
  {
    id: "access",
    title: "Early access",
    body: (
      <>
        <p>
          Requesting early access adds your details to a list. It does not create an account,
          install software, guarantee access, or start a paid relationship.
        </p>
        <p>
          If access is offered later, separate product terms will apply. You can ask to be removed
          from the list at any time through the <Link href="/contact">contact form</Link>.
        </p>
      </>
    ),
  },
  {
    id: "product",
    title: "Product information and sample data",
    body: (
      <>
        <p>
          Descriptions on this website explain the product as it is being built. Features marked
          as in development or planned are not available today, and no delivery date is promised.
        </p>
        <p>
          Every screen, amount and account name shown on this site is illustrative sample data.
          Figures using the naira symbol are examples, not the finances of a real person.
        </p>
      </>
    ),
  },
  {
    id: "advice",
    title: "No financial advice",
    body: (
      <>
        <p>
          MoniDey is a record-keeping and budgeting tool. It does not provide financial,
          investment, tax or legal advice, and it does not manage money on your behalf.
        </p>
        <p>
          Budgets and goals are limits and targets that you set. They are not guarantees of savings
          or of financial improvement. For advice about your situation, speak to a qualified
          professional.
        </p>
      </>
    ),
  },
  {
    id: "ip",
    title: "Brand and content",
    body: (
      <p>
        The MoniDey name, brand mark, interface designs and written content on this site belong to
        the operator. You may not copy them for commercial use without permission. Nothing here
        grants a licence to the MoniDey name or designs.
      </p>
    ),
  },
  {
    id: "links",
    title: "Third-party services",
    body: (
      <p>
        The product may rely on third-party providers for hosting, email or similar services. This
        draft does not name providers until an agreement exists. Links to other websites are
        provided for convenience, and their terms apply when you use them.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers and liability",
    body: (
      <>
        <p>
          The full disclaimer and liability position requires professional drafting. This draft
          does not limit or exclude liability in any way.
        </p>
        <p>
          Placeholder for review: <Placeholder>limitation of liability to be drafted</Placeholder>.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <>
        <p>
          The governing law and the courts that will hear disputes are not yet confirmed.
        </p>
        <p>
          Placeholder for review: <Placeholder>governing law and jurisdiction to be confirmed</Placeholder>
          .
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <>
        <p>
          These terms will be replaced by a reviewed version before launch. The page will show the
          date of the current version.
        </p>
        <p>
          Send questions about these terms through the <Link href="/contact">contact form</Link>.
          A formal legal contact address will be published when confirmed.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalShell
      title="Terms of use (draft)"
      lede="Draft terms for this website and the MoniDey application. Published early for transparency while the product is in development."
      updated="December 2026"
      version="0.1"
      sections={sections}
    />
  );
}
