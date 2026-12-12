import { DashboardMockup } from "@/components/product/DashboardMockup";
import { Reveal } from "@/components/motion/Reveal";

const chips = ["Total balance", "Monthly cash flow", "Spending by category", "Recent transactions"];

export function DashboardSection() {
  return (
    <section className="section dashboard-section" aria-labelledby="dashboard-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">The dashboard</p>
          <h2 id="dashboard-title" className="display-2">
            Your financial picture, at a glance.
          </h2>
          <p className="lede">
            See your balance, understand your monthly cash flow and keep an eye on your spending
            from one thoughtfully designed dashboard.
          </p>
        </Reveal>

        <Reveal className="dash-shell">
          <DashboardMockup />
          <div className="dash-caption">
            {chips.map((chip) => (
              <span className="chip" key={chip}>
                <i aria-hidden="true" />
                {chip}
              </span>
            ))}
            <span className="chip">Illustrative figures</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
