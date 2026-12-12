import type { ReactNode } from "react";
import { Info } from "@/components/ui/Icons";

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

type LegalShellProps = {
  title: string;
  lede: string;
  updated: string;
  version: string;
  sections: LegalSection[];
  children?: ReactNode;
};

export function LegalShell({ title, lede, updated, version, sections, children }: LegalShellProps) {
  return (
    <>
      <header className="doc-head">
        <div className="container">
          <div className="doc-head__inner">
            <p className="eyebrow eyebrow--light">Legal · draft</p>
            <h1>{title}</h1>
            <p>{lede}</p>
            <div className="doc-meta">
              <span>Draft, not reviewed</span>
              <span>Version {version}</span>
              <span>Prepared {updated}</span>
            </div>
            <div className="doc-banner" role="note">
              <Info />
              <p>
                <strong>Draft content.</strong> This page is a working draft prepared for the
                MoniDey team. It is not legal advice and has not been reviewed by a qualified
                professional. It makes no claim about registration, regulatory status or
                certification. Details marked in yellow require owner input before publication.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container doc-wrap">
        <nav className="doc-toc" aria-label="On this page">
          <p>On this page</p>
          {sections.map((section, index) => (
            <a href={`#${section.id}`} key={section.id}>
              {index + 1}. {section.title}
            </a>
          ))}
        </nav>

        <article className="doc-prose">
          {sections.map((section, index) => (
            <section id={section.id} key={section.id}>
              <h2>
                {index + 1}. {section.title}
              </h2>
              {section.body}
            </section>
          ))}
          {children}
        </article>
      </div>
    </>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="ph" title="Owner input required">
      {children}
    </span>
  );
}
