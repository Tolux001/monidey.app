import Link from "next/link";
import { BudgetSnapshot, CashFlowCard, GoalSnapshot, OverviewCard, TransactionsCard } from "@/components/product/ProductCards";
import { cashFlow, naira } from "@/lib/sample-data";
import { ArrowRight, Check, Transfer } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

const maxFlow = Math.max(...cashFlow.map((m) => Math.max(m.moneyIn, m.moneyOut)));

const items = [
  {
    index: "01",
    tag: "Transactions",
    title: "See where the month actually went.",
    copy: "Get a clearer picture of your financial life with an overview of your balance, cash flow, spending activity and recent transactions.",
    points: [
      "Balance and cash flow on one screen",
      "Recent activity, grouped by category",
      "Every amount shown in naira",
    ],
    media: "overview",
  },
  {
    index: "02",
    tag: "Cash flow",
    title: "Money in, money out, and what moves between.",
    copy: "Keep track of the money coming in, going out and moving between your accounts. Transfers stay separate, so they never inflate what you earned or what you spent.",
    points: [
      "Income and spending counted apart",
      "Transfers marked as movement, not change",
      "A net figure you can trust",
    ],
    media: "cashflow",
  },
  {
    index: "03",
    tag: "Budgets",
    title: "Give each category a limit.",
    copy: "Set spending limits for your categories and understand how much you have used and what remains. One monthly limit per category, visible while you decide.",
    points: [
      "Monthly limits per category",
      "Used and remaining, side by side",
      "Change a limit when your month changes",
    ],
    media: "budget",
  },
  {
    index: "04",
    tag: "Goals",
    title: "Savings with a destination.",
    copy: "Give your savings intentions direction by setting targets and tracking contributions over time. Designed to help you stay close to the progress you are making.",
    points: [
      "A clear target for each intention",
      "Contributions recorded against the goal",
      "Progress you can see at a glance",
    ],
    media: "goals",
    note: "Designed to help. Goal tracking is in development and still under verification.",
  },
];

function MonthChart() {
  return (
    <div className="visual-card" aria-hidden="true">
      <div className="visual-card__head">
        <h4>Six months of cash flow</h4>
        <span>In vs out</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "0.5rem", height: "96px" }}>
        {cashFlow.map((month) => (
          <div
            key={month.month}
            style={{ flex: 1, display: "flex", gap: "3px", alignItems: "flex-end", height: "100%" }}
          >
            <span
              style={{
                flex: 1,
                height: `${(month.moneyIn / maxFlow) * 100}%`,
                background: "var(--mint-500)",
                borderRadius: "4px 4px 0 0",
              }}
            />
            <span
              style={{
                flex: 1,
                height: `${(month.moneyOut / maxFlow) * 100}%`,
                background: "var(--navy-800)",
                borderRadius: "4px 4px 0 0",
                opacity: 0.85,
              }}
            />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.4rem" }}>
        {cashFlow.map((month) => (
          <span
            key={month.month}
            style={{ flex: 1, textAlign: "center", fontSize: "0.6875rem", color: "var(--muted)" }}
          >
            {month.month}
          </span>
        ))}
      </div>
      <p className="sample-note" style={{ marginTop: "0.7rem" }}>
        November: {naira(480000)} in, {naira(312400)} out.
      </p>
    </div>
  );
}

export function Showcase() {
  return (
    <section className="section" aria-labelledby="showcase-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Inside the product</p>
          <h2 id="showcase-title" className="display-2">
            Everything you need to understand your money better.
          </h2>
          <p className="lede">
            Four connected views. Each one answers a question you already ask yourself, and each
            one uses the same records.
          </p>
        </Reveal>

        <div className="showcase">
          {items.map((item, index) => (
            <Reveal as="article" className="showcase__row" key={item.index} delay={0.04 * index}>
              <div className="showcase__copy">
                <p className="showcase__num num">{item.index}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <ul className="feature-list">
                  {item.points.map((point) => (
                    <li key={point}>
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
                {item.note ? <p className="sample-note">{item.note}</p> : null}
              </div>

              <div className="showcase__media">
                <div className="showcase__media-inner">
                  {item.media === "overview" ? (
                    <>
                      <OverviewCard />
                      <TransactionsCard />
                    </>
                  ) : null}
                  {item.media === "cashflow" ? (
                    <>
                      <CashFlowCard />
                      <MonthChart />
                    </>
                  ) : null}
                  {item.media === "budget" ? <BudgetSnapshot /> : null}
                  {item.media === "goals" ? <GoalSnapshot /> : null}
                  <p className="showcase__note">Sample data for illustration</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="philosophy__aside">
          <Link href="/features" className="link-arrow">
            See the full product walkthrough
            <ArrowRight />
          </Link>
          <span className="sample-note">
            <Transfer /> Transfers never count as income or spending.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
