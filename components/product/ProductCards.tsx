import {
  budgets,
  goals,
  monthOverview,
  naira,
  netFlow,
  percent,
  transactions,
} from "@/lib/sample-data";
import {
  ArrowDownLeft,
  Bus,
  Coffee,
  Signal,
  Target,
  Transfer,
  Wallet,
} from "@/components/ui/Icons";

export function OverviewCard() {
  return (
    <div className="visual-card">
      <div className="visual-card__head">
        <h4>November overview</h4>
        <span>Sample</span>
      </div>
      <p className="overview-total num">{naira(monthOverview.balance)}</p>
      <p className="body-sm" style={{ marginTop: "0.15rem" }}>
        Total balance across your accounts
      </p>
      <div className="overview-split">
        <div className="overview-stat overview-stat--in">
          <span>Money in</span>
          <strong className="num">{naira(monthOverview.moneyIn)}</strong>
        </div>
        <div className="overview-stat">
          <span>Money out</span>
          <strong className="num">{naira(monthOverview.moneyOut)}</strong>
        </div>
      </div>
      <p className="sample-note" style={{ marginTop: "0.85rem" }}>
        Net this month +{naira(netFlow)}
      </p>
    </div>
  );
}

export function TransactionsCard() {
  const items = transactions.slice(1, 5);
  const icons = {
    in: ArrowDownLeft,
    food: Coffee,
    transport: Bus,
    transfer: Transfer,
    data: Signal,
    bills: Wallet,
  };

  return (
    <div className="visual-card">
      <div className="visual-card__head">
        <h4>Recent activity</h4>
        <span>Last 7 days</span>
      </div>
      <div className="tx-list">
        {items.map((tx) => {
          const Icon = icons[tx.icon];
          return (
            <div className={`tx-line ${tx.kind === "in" ? "tx-line--in" : ""}`} key={tx.name}>
              <span className="tx-line__icon">
                <Icon />
              </span>
              <div className="tx-line__body">
                <b>{tx.name}</b>
                <span>
                  {tx.meta}
                  {tx.kind === "move" ? " · Not income or expense" : ""}
                </span>
              </div>
              <span
                className={`tx-line__amount ${
                  tx.kind === "in"
                    ? "tx-line__amount--in"
                    : tx.kind === "move"
                      ? "tx-line__amount--move"
                      : ""
                } num`}
              >
                {tx.kind === "in" ? "+" : tx.kind === "out" ? "−" : ""}
                {naira(tx.amount)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CashFlowCard() {
  return (
    <div className="visual-card">
      <div className="visual-card__head">
        <h4>November cash flow</h4>
        <span>Sample</span>
      </div>
      <div className="flow-grid">
        <div className="flow-cell flow-cell--in">
          <span>In</span>
          <strong className="num">{naira(monthOverview.moneyIn)}</strong>
        </div>
        <div className="flow-cell">
          <span>Out</span>
          <strong className="num">{naira(monthOverview.moneyOut)}</strong>
        </div>
        <div className="flow-cell">
          <span>Net</span>
          <strong className="num">+{naira(netFlow)}</strong>
        </div>
      </div>
      <div className="tx-line">
        <span className="tx-line__icon">
          <Transfer />
        </span>
        <div className="tx-line__body">
          <b>Transfer to savings</b>
          <span>Between your accounts</span>
        </div>
        <span className="tx-line__amount tx-line__amount--move num">
          {naira(monthOverview.transfers)}
        </span>
      </div>
      <p className="sample-note" style={{ marginTop: "0.6rem" }}>
        Transfers are shown separately. They do not change income or spending totals.
      </p>
    </div>
  );
}

export function BudgetSnapshot() {
  return (
    <div className="visual-card">
      <div className="visual-card__head">
        <h4>Food &amp; groceries</h4>
        <span>November</span>
      </div>
      <div className="budget-detail" style={{ marginTop: 0 }}>
        <div className="budget-detail__top">
          <span className="budget-detail__title num">₦37,500 / ₦50,000</span>
          <span className="budget-detail__pct">75% used</span>
        </div>
        <div className="meter">
          <div className="meter__fill" style={{ width: "75%" }} />
        </div>
        <div className="budget-detail__amounts">
          <span>
            <strong className="num">₦12,500</strong> remaining
          </span>
          <span>Category limit</span>
        </div>
      </div>
      {budgets.slice(1, 3).map((item) => (
        <div className="tx-line" key={item.name}>
          <div className="tx-line__body">
            <b>{item.name}</b>
            <span>{item.note}</span>
          </div>
          <span className="tx-line__amount num">
            {naira(item.spent)} / {naira(item.limit)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function GoalSnapshot() {
  return (
    <div className="goal-stack">
      {goals.slice(0, 2).map((goal, index) => {
        const pct = percent(goal.saved, goal.target);
        return (
          <div className={`goal-card ${index === 0 ? "goal-card--primary" : ""}`} key={goal.name}>
            <div className="goal-card__top">
              <span className="goal-card__name">
                <span className="goal-card__icon">
                  <Target />
                </span>
                {goal.name}
              </span>
              <span className="goal-card__pct num">{pct}%</span>
            </div>
            <p className="goal-card__value num">
              {naira(goal.saved)} <small>of {naira(goal.target)}</small>
            </p>
            <div className="meter">
              <div className="meter__fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="goal-card__foot">
              <span>{naira(goal.target - goal.saved)} to go</span>
              <span>Planned {naira(goal.contribution)} / month</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
