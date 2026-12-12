import { GoalSnapshot } from "@/components/product/ProductCards";
import { Check } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

export function GoalsSection() {
  return (
    <section className="section goals" aria-labelledby="goals-title">
      <div className="container split split--reverse">
        <Reveal className="split__copy">
          <p className="eyebrow">Savings goals</p>
          <h2 id="goals-title" className="display-2">
            Make progress toward what matters.
          </h2>
          <p className="lede">
            Whether you&apos;re saving for something important or building a financial cushion,
            give your goals a clear target and track your progress.
          </p>
          <ul className="mini-points">
            <li>
              <Check /> Name the thing you are saving for
            </li>
            <li>
              <Check /> Set a target amount, in naira
            </li>
            <li>
              <Check /> Record contributions and see what remains
            </li>
          </ul>
          <p className="sample-note">
            Designed to help. Goal tracking is in development and still under verification.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <GoalSnapshot />
          <p className="sample-note" style={{ marginTop: "0.85rem" }}>
            Illustrative goals and contributions.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
