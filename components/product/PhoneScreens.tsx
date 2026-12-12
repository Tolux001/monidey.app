import type { ReactNode } from "react";
import { budgets, budgetTotal, monthOverview, naira, netFlow, percent, transactions } from "@/lib/sample-data";
import { Bus, Chart, Coffee, Home, Signal, Target, Wallet } from "@/components/ui/Icons";

function StatusBar() {
  return (
    <>
      <div className="phone__island" aria-hidden="true" />
      <div className="status" aria-hidden="true">
        <span className="num">9:41</span>
        <span className="status__icons">
          <Signal width="13" height="13" />
          <i />
        </span>
      </div>
    </>
  );
}

function Tabs() {
  return (
    <div className="p-tabs" aria-hidden="true">
      <span className="p-tab" data-active="true">
        <Home /> Home
      </span>
      <span className="p-tab">
        <Chart /> Activity
      </span>
      <span className="p-tab">
        <Wallet /> Budgets
      </span>
      <span className="p-tab">
        <Target /> Goals
      </span>
    </div>
  );
}

export function Phone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="phone-wrap">
      <div className="phone" role="img" aria-label={label}>
        <div className="phone__screen" aria-hidden="true">
          <StatusBar />
          {children}
        </div>
      </div>
    </div>
  );
}

export function DashboardPhone() {
  return (
    <Phone label="MoniDey app home screen showing a sample total balance of one million, two hundred and forty-eight thousand, five hundred naira, money in and out this month, and two budget categories.">
      <div className="p-screen">
        <div className="p-greet">
          <div className="p-greet__text">
            <span className="p-greet__hi">Good morning</span>
            <span className="p-greet__name">Ada</span>
          </div>
          <span className="p-avatar">AO</span>
        </div>

        <div className="p-balance">
          <p className="p-balance__label">Total balance</p>
          <p className="p-balance__value num">
            {naira(monthOverview.balance)}
            <small>.00</small>
          </p>
          <span className="p-balance__chip num">↑ {naira(netFlow)} net this month</span>
          <div className="p-split">
            <div className="p-split__item">
              <span>Money in</span>
              <strong>{naira(monthOverview.moneyIn)}</strong>
            </div>
            <div className="p-split__item">
              <span>Money out</span>
              <strong>{naira(monthOverview.moneyOut)}</strong>
            </div>
          </div>
        </div>

        <div className="p-head">
          <h3>Budgets this month</h3>
          <span>See all</span>
        </div>

        <div className="p-budgets">
          {budgets.slice(0, 3).map((item, index) => {
            const used = percent(item.spent, item.limit);
            return (
              <div key={item.name}>
                <div className="p-budget__top">
                  <strong>{item.name}</strong>
                  <em>
                    {naira(item.spent)} / {naira(item.limit)}
                  </em>
                </div>
                <div className="meter">
                  <div
                    className={`meter__fill ${index === 0 ? "meter__fill--mint" : ""}`}
                    style={{ width: `${used}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-head">
          <h3>Recent activity</h3>
          <span>See all</span>
        </div>

        <div>
          {transactions.slice(1, 3).map((tx) => (
            <div className="tx-row" key={tx.name}>
              <span className="tx-row__icon">{tx.icon === "food" ? <Coffee /> : <Bus />}</span>
              <div className="tx-row__body">
                <b>{tx.name}</b>
                <span>{tx.meta}</span>
              </div>
              <span className="tx-row__amount">−{naira(tx.amount)}</span>
            </div>
          ))}
        </div>

        <Tabs />
      </div>
    </Phone>
  );
}

export function BudgetsPhone() {
  const used = percent(budgetTotal.spent, budgetTotal.limit);

  return (
    <Phone label="MoniDey budgets screen showing four sample monthly category limits and how much of each limit is used.">
      <div className="p-screen">
        <div className="p-head">
          <h3>Budgets</h3>
          <span>November</span>
        </div>

        <div className="p-total">
          <div className="p-total__label">
            <span>Total budget</span>
            <span className="num">{used}% used</span>
          </div>
          <p className="p-total__value num">
            {naira(budgetTotal.spent)} <em>of {naira(budgetTotal.limit)}</em>
          </p>
          <div className="meter">
            <div className="meter__fill meter__fill--mint" style={{ width: `${used}%` }} />
          </div>
        </div>

        <div>
          {budgets.slice(0, 4).map((item) => {
            const pct = percent(item.spent, item.limit);
            return (
              <div className="p-cat-row" key={item.name}>
                <div className="p-cat-body">
                  <div className="p-cat-name">
                    {item.name}
                    <span>{pct}%</span>
                  </div>
                  <div className="meter">
                    <div
                      className={`meter__fill ${pct >= 90 ? "meter__fill--warn" : ""}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <span className="p-cat-amount num">{naira(item.limit - item.spent)}</span>
              </div>
            );
          })}
        </div>

        <Tabs />
      </div>
    </Phone>
  );
}
