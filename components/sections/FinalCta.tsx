import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

type FinalCtaProps = {
  title?: string;
  copy?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  note?: string;
};

export function FinalCta({
  title = "Take the first step toward clearer finances.",
  copy = "Build better money habits and give your everyday finances more direction with MoniDey.",
  secondaryHref = "/features",
  secondaryLabel = "Explore features",
  note = "Early access is not a download yet. Requests help us shape the first release.",
}: FinalCtaProps) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container cta-band__inner">
        <Reveal>
          <p className="eyebrow eyebrow--light" style={{ justifyContent: "center" }}>
            Early access
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="cta-title">{title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p>{copy}</p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="cta-band__actions">
            <Link href="/early-access" className="btn btn--mint">
              Get early access
              <ArrowRight />
            </Link>
            <Link href={secondaryHref} className="btn btn--outline-light">
              {secondaryLabel}
            </Link>
          </div>
          <p className="cta-band__note">{note}</p>
        </Reveal>
      </div>
    </section>
  );
}
