import { BudgetExplorer } from "@/components/product/BudgetExplorer";
import { Check } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

export function BudgetSection() {
  return (
    <section className="section budget-section" aria-labelledby="budget-title">
      <div className="container split">
        <Reveal className="split__copy">
          <p className="eyebrow">Budgets</p>
          <h2 id="budget-title" className="display-2">
            Give every naira a purpose.
          </h2>
          <p className="lede">
            Set clear limits for your spending categories and see how your everyday decisions
            affect your budget.
          </p>
          <ul className="mini-points">
            <li>
              <Check /> One recurring monthly limit for each category
            </li>
            <li>
              <Check /> Used and remaining amounts together, in naira
            </li>
            <li>
              <Check /> A total budget that adds up the categories you keep
            </li>
          </ul>
          <p className="sample-note">Sample budget · select a category on the card.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <BudgetExplorer />
        </Reveal>
      </div>
    </section>
  );
}
