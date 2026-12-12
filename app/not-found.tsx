import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <p className="eyebrow">Page not found</p>
        <h1 className="display-2">This page is not here.</h1>
        <p className="lede">
          The link may be old, or the page may have moved. Start from the homepage or read how
          MoniDey works.
        </p>
        <div className="page-hero__actions" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn">
            Back to home
            <ArrowRight />
          </Link>
          <Link href="/features" className="btn btn--ghost">
            Explore features
          </Link>
        </div>
      </div>
    </section>
  );
}
