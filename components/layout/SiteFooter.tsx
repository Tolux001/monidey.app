import Link from "next/link";
import { Brand } from "@/components/layout/Brand";
import { footerNav, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Brand />
            <p>
              A personal finance companion for understanding your spending, your budgets and
              the progress you are making.
            </p>
            <span className="footer__badge">
              <i aria-hidden="true" />
              In development
            </span>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="footer__title">{group.title}</h2>
              <ul className="footer__list">
                {group.items.map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.tagline}
          </p>
          <p>Screens and figures on this site are illustrative sample data.</p>
        </div>
      </div>
    </footer>
  );
}
