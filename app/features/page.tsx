import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { OverviewCard, TransactionsCard, CashFlowCard, BudgetSnapshot, GoalSnapshot } from "@/components/product/ProductCards";
import { Check, Info } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Features — MoniDey",
  description:
    "A closer look at MoniDey: transactions and cash flow, monthly category budgets, savings goals and one clear dashboard. See what is available today and what is still in development.",
  path: "/features",
});

const blocks = [
  {
    id: "dashboard",
    index: "01",
    status: "In the current build",
    statusClass: "tag--live",
    title: "One dashboard for your financial picture",
    copy: "Get a clearer picture of your financial life with an overview of your balance, cash flow, spending activity and recent transactions. Every part of the dashboard reads from the same records, so the numbers stay in agreement.",
    spec: [
      ["Shows", "Total balance, money in, money out and net movement"],
      ["Also shows", "Spending by category and recent activity"],
      ["Currency", "Naira, with tabular figures for easy reading"],
      ["Not included", "Investment tracking, credit scores or lending offers"],
    ],
    media: <OverviewCard />,
    extra: <TransactionsCard />,
    note: "Sample figures for illustration.",
  },
  {
    id: "transactions",
    index: "02",
    status: "In the current build",
    statusClass: "tag--live",
    title: "Money in, money out, and what moves between",
    copy: "Keep track of the money coming in, going out and moving between your accounts. A transfer changes where money sits, not how much you earned or spent, so MoniDey keeps it out of both totals.",
    spec: [
      ["Records", "Income, spending and transfers"],
      ["Transfers", "Shown separately, never counted as income or expense"],
      ["Categories", "Each transaction can carry a spending category"],
      ["Not included", "MoniDey does not move money or hold your funds"],
    ],
    media: <CashFlowCard />,
    note: "Sample figures for illustration.",
  },
  {
    id: "budgets",
    index: "03",
    status: "In the current build",
    statusClass: "tag--live",
    title: "Monthly category budgets you can see while spending",
    copy: "Set spending limits for your categories and understand how much you have used and what remains. Each category has one monthly limit, and the total adds up the categories you keep.",
    spec: [
      ["Cycle", "Monthly, repeating for each category"],
      ["Each category shows", "Limit, amount used, percentage used and what remains"],
      ["Editing", "Change a limit when your month changes"],
      ["Currently not offered", "Weekly, yearly, rollover or shared budgets"],
    ],
    media: <BudgetSnapshot />,
    note: "Sample budget for illustration.",
  },
  {
    id: "goals",
    index: "04",
    status: "In development",
    statusClass: "tag--dev",
    title: "Savings goals with a target you can see",
    copy: "Give your savings intentions direction by setting targets and tracking contributions over time. Goal tracking is built in development, but its full verification is still pending, so we describe it as designed to help rather than available today.",
    spec: [
      ["Designed to", "Give each intention a name, a target and visible progress"],
      ["Planned display", "Amount saved, amount remaining and percentage complete"],
      ["Status", "In development, verification pending"],
      ["Availability", "Will be confirmed before public launch"],
    ],
    media: <GoalSnapshot />,
    note: "Illustrative goals. Not a verified public feature.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Product walkthrough"
        title="A closer look at how MoniDey works."
        lede="MoniDey connects your records, budgets, goals and overview. This page explains what each part does, how the parts fit together, and what is still being built."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/features", label: "Features" },
        ]}
      >
        <div className="page-hero__actions">
          <a className="btn" href="/early-access">
            Get early access
          </a>
          <a className="btn btn--ghost" href="#dashboard">
            Start with the dashboard
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="status-key" role="note" aria-label="Feature status key">
            <div>
              <span className="tag tag--live">In the current build</span> Working in the
              development build today.
            </div>
            <div>
              <span className="tag tag--dev">In development</span> Built, not yet verified for
              release.
            </div>
            <div>
              <span className="tag tag--planned">Planned</span> An idea for later. Not available.
            </div>
          </div>

          <div className="walkthrough">
            {blocks.map((block) => (
              <article className="feature-block" id={block.id} key={block.id}>
                <Reveal className="feature-block__copy">
                  <div className="feature-block__meta">
                    <span className="feature-block__index num">{block.index}</span>
                    <span className={`tag ${block.statusClass}`}>{block.status}</span>
                  </div>
                  <h2>{block.title}</h2>
                  <p>{block.copy}</p>
                  <dl className="spec">
                    {block.spec.map(([term, detail]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
                <Reveal className="feature-block__media" delay={0.08}>
                  <div>
                    {block.media}
                    {block.extra ?? null}
                    <p className="showcase__note">{block.note}</p>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="connect-title">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">How it fits together</p>
            <h2 id="connect-title" className="display-2">
              Four views, one set of records.
            </h2>
            <p className="lede">
              Nothing in MoniDey stands alone. A transaction feeds your cash flow, reduces a
              budget and, when you choose, adds to a goal.
            </p>
          </Reveal>

          <div className="connect">
            {[
              {
                num: "01",
                title: "Record",
                text: "Add income, spending and transfers. A transfer is marked as movement, so it stays out of both totals.",
              },
              {
                num: "02",
                title: "Understand",
                text: "The dashboard and cash flow show what came in, what left and what stayed with you.",
              },
              {
                num: "03",
                title: "Plan",
                text: "Monthly category limits turn an intention into a number you see while you spend.",
              },
              {
                num: "04",
                title: "Progress",
                text: "Goals give savings a destination. Contributions count toward the target you set.",
              },
            ].map((step) => (
              <Reveal className="connect__item" key={step.num}>
                <span className="connect__num num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="flownote">
            <Info />
            <p>
              MoniDey does not connect to a bank account to move money, does not offer credit and
              does not give financial advice. Figures in the product are the records you add.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="roadmap-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">What comes next</p>
            <h2 id="roadmap-title" className="display-2">
              Clear about what is ready and what is not.
            </h2>
            <p className="lede">
              A short, honest view of the product today. This list changes as development
              continues.
            </p>
          </Reveal>

          <div className="roadmap">
            <Reveal className="roadmap__col">
              <span className="tag tag--live">In the current build</span>
              <h3 style={{ marginTop: "0.85rem" }}>Working today</h3>
              <p>Available in the development build.</p>
              <ul className="roadmap__list">
                {[
                  "Dashboard with balance and monthly cash flow",
                  "Income, spending and transfer records",
                  "Monthly recurring category budgets",
                  "Recent transaction history",
                ].map((item) => (
                  <li key={item}>
                    <Check /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="roadmap__col" delay={0.08}>
              <span className="tag tag--dev">In development</span>
              <h3 style={{ marginTop: "0.85rem" }}>Built, under verification</h3>
              <p>In the product, not yet confirmed for release.</p>
              <ul className="roadmap__list">
                {[
                  "Savings goals with targets and progress",
                  "Goal contribution history",
                  "Clearer monthly insight summaries",
                ].map((item) => (
                  <li key={item}>
                    <Check /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="roadmap__col" delay={0.16}>
              <span className="tag tag--planned">Planned</span>
              <h3 style={{ marginTop: "0.85rem" }}>Ideas, not promises</h3>
              <p>Explored for later. No date is promised.</p>
              <ul className="roadmap__list">
                {[
                  "More ways to organize spending categories",
                  "Export of your own records",
                  "Improved month-to-month comparisons",
                ].map((item) => (
                  <li className="is-planned" key={item}>
                    <Check /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCta
        title="See it with your own numbers."
        copy="Early access requests are open while MoniDey finishes development. Tell us how you track money today."
        secondaryHref="/about"
        secondaryLabel="Read our story"
      />
    </>
  );
}
