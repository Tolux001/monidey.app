import { Check, Minus } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

const cards = [
  {
    number: "01",
    problem: "Spending lives in three places.",
    fix: "One clear record",
    solution:
      "Bank alerts, transfer receipts and memory do not add up to a picture. MoniDey keeps income, spending and transfers together, so the month makes sense.",
  },
  {
    number: "02",
    problem: "Budgets that ignore real life.",
    fix: "Limits that fit the month",
    solution:
      "A limit only helps if you can see it while you spend. Each category shows what you have used and what is left.",
  },
  {
    number: "03",
    problem: "Savings without a direction.",
    fix: "Goals with a target",
    solution:
      "An intention needs a number and a way to measure it. Give each goal a target and track contributions over time.",
  },
];

export function Problems() {
  return (
    <section className="section section--paper" aria-labelledby="problems-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Why MoniDey exists</p>
          <h2 id="problems-title" className="display-2">
            Managing money shouldn&apos;t feel complicated.
          </h2>
          <p className="lede">
            Between everyday expenses, income, savings and financial responsibilities, it can be
            difficult to understand where your money is going. MoniDey brings these pieces
            together in one clear experience.
          </p>
        </Reveal>

        <div className="problems">
          {cards.map((card, index) => (
            <Reveal as="article" className="problem-card" key={card.number} delay={index * 0.08}>
              <div className="problem-card__top">
                <p className="problem-card__label">
                  <span>The problem</span>
                  <span>{card.number}</span>
                </p>
                <h3>{card.problem}</h3>
              </div>
              <div className="problem-card__bottom">
                <p className="problem-card__fix">
                  <Check /> With MoniDey
                </p>
                <h4>{card.fix}</h4>
                <p>{card.solution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
