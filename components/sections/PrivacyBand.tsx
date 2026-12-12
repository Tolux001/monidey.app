import Link from "next/link";
import { ArrowRight, Lock, Shield, Eye } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

const points = [
  {
    icon: Lock,
    title: "Built around your own records",
    text: "Your transactions, budgets and goals belong to your account. The product is designed to show them to you, not to an audience.",
  },
  {
    icon: Shield,
    title: "No advertising model",
    text: "MoniDey is not designed around adverts or the resale of personal financial information.",
  },
  {
    icon: Eye,
    title: "Plain language, published early",
    text: "The privacy page is a draft you can read today. Only controls that are actually in place are described as available.",
  },
];

export function PrivacyBand() {
  return (
    <section className="section privacy-band" aria-labelledby="privacy-title">
      <div className="container privacy-band__inner">
        <Reveal>
          <p className="eyebrow eyebrow--light">Privacy</p>
          <h2 id="privacy-title" className="display-2">
            Your financial information deserves thoughtful care.
          </h2>
          <p>
            Personal finance data is sensitive. MoniDey is designed around user-specific
            financial records, with a clear view of what the product does and does not do with
            them.
          </p>
          <p>
            We do not make security or compliance claims we cannot show. Before launch, the
            controls in place will be described here in detail.
          </p>
          <Link href="/privacy" className="link-arrow">
            Read the privacy draft
            <ArrowRight />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="privacy-points">
            {points.map((point) => {
              const Icon = point.icon;
              return (
                <div className="privacy-point" key={point.title}>
                  <span className="privacy-point__icon">
                    <Icon />
                  </span>
                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
