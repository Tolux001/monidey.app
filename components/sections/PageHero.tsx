import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lede: string;
  children?: ReactNode;
  tone?: "light" | "navy";
  crumbs?: { href: string; label: string }[];
};

export function PageHero({ eyebrow, title, lede, children, tone = "light", crumbs }: PageHeroProps) {
  return (
    <section className={`page-hero ${tone === "navy" ? "page-hero--navy" : ""}`}>
      {tone === "light" ? <div className="page-hero__bg" aria-hidden="true" /> : null}
      <div className="container">
        <div className="page-hero__inner">
          {crumbs?.length ? (
            <nav className="page-hero__crumbs" aria-label="Breadcrumb">
              {crumbs.map((crumb, index) => (
                <span key={crumb.href}>
                  {index === crumbs.length - 1 ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <>
                      <a href={crumb.href}>{crumb.label}</a> /
                    </>
                  )}
                </span>
              ))}
            </nav>
          ) : null}
          <p className={`eyebrow ${tone === "navy" ? "eyebrow--light" : ""}`}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
