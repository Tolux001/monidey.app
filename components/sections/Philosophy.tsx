import Link from "next/link";
import { ArrowRight, Eye, Spark, Layers, Compass } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

const principles = [
  {
    num: "01",
    icon: Eye,
    title: "Clarity before control",
    text: "You cannot manage what you cannot see. MoniDey starts with understanding, then leaves the decisions with you.",
  },
  {
    num: "02",
    icon: Spark,
    title: "Progress over pressure",
    text: "Steady movement counts. The product shows what changed, without scores, streaks or judgement.",
  },
  {
    num: "03",
    icon: Layers,
    title: "Honest numbers",
    text: "A transfer is not income. A limit is not a promise. Those differences stay visible in every view.",
  },
  {
    num: "04",
    icon: Compass,
    title: "Your pace, your plan",
    text: "MoniDey does not compare you with anyone else. Your categories, your targets, your priorities.",
  },
];

export function Philosophy() {
  return (
    <section className="section philosophy" aria-labelledby="philosophy-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our approach</p>
          <h2 id="philosophy-title" className="display-2">
            A better relationship with your money starts with clarity.
          </h2>
          <p className="lede">
            MoniDey is built to help you see your own numbers clearly. It does not guess, and it
            does not spend your money for you.
          </p>
        </Reveal>

        <Reveal>
          <div className="philosophy__grid">
            {principles.map((item) => (
              <article className="philosophy__item" key={item.num}>
                <p className="philosophy__num">{item.num}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="philosophy__aside">
            <Link href="/about" className="link-arrow">
              Why we built MoniDey
              <ArrowRight />
            </Link>
            <span className="sample-note">
              No guaranteed savings. No automated financial advice.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
