import {
  budgets,
  cashFlow,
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
  Transfer,
  Wallet,
} from "@/components/ui/Icons";

const maxFlow = Math.max(...cashFlow.map((m) => Math.max(m.moneyIn, m.moneyOut)));

const txIcon = {
  in: ArrowDownLeft,
  food: Coffee,
  transport: Bus,
  transfer: Transfer,
  data: Signal,
  bills: Wallet,
} as const;

export function DashboardMockup() {
  return (
    <div className="dash-wrap">
      <div className="dash">
        <div className="dash__bar">
          <div className="dash__who">
            <span className="dash__avatar">AO</span>
            <div>
              <p>Good evening</p>
              <p>Ada Okafor</p>
            </div>
          </div>
          <div className="dash__tools">
            <span className="dash__pill">
              <span className="dash__dot" aria-hidden="true" />
              November 2026
            </span>
            <span className="dash__pill dash__pill--mint dash__hide-sm">Sample data</span>
          </div>
        </div>

        <div className="dash__body">
          <div className="dash__col">
            <div className="dash-card dash-balance">
              <p className="dash-balance__label">Total balance</p>
              <p className="dash-balance__value num">
                {naira(monthOverview.balance)}
                <small>.00</small>
              </p>
              <div className="dash-balance__row">
                <span className="dash-stat">
                  Money in <b>{naira(monthOverview.moneyIn)}</b>
                </span>
                <span className="dash-stat">
                  Money out <b>{naira(monthOverview.moneyOut)}</b>
                </span>
                <span className="dash-stat">
                  Net <b>+{naira(netFlow)}</b>
                </span>
              </div>
              <p className="dash-note">
                Transfers of {naira(monthOverview.transfers)} moved between accounts and are
                not counted as income or spending.
              </p>
            </div>

            <div className="dash-card dash-card--grow">
              <div className="dash-card__head">
                <h4>Cash flow</h4>
                <span className="legend">
                  <span>
                    <i className="in" />
                    In
                  </span>
                  <span>
                    <i className="out" />
                    Out
                  </span>
                </span>
              </div>
              <div className="chart" aria-hidden="true">
                {cashFlow.map((month) => (
                  <div className="chart__group" key={month.month}>
                    <div className="chart__bars">
                      <div
                        className="chart__bar chart__bar--in"
                        style={{ height: `${(month.moneyIn / maxFlow) * 100}%` }}
                      />
                      <div
                        className="chart__bar"
                        style={{ height: `${(month.moneyOut / maxFlow) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="chart__labels" aria-hidden="true">
                {cashFlow.map((month) => (
                  <span key={month.month}>{month.month}</span>
                ))}
              </div>
              <p className="sr-only">
                Cash flow from June to November 2026. Income ranged from four hundred and twenty
                thousand to four hundred and eighty thousand naira. Spending ranged from two
                hundred and eighty-eight thousand to three hundred and sixty-two thousand naira.
              </p>
            </div>
          </div>

          <div className="dash__col">
            <div className="dash-card">
              <div className="dash-card__head">
                <h4>Spending by category</h4>
                <span className="dash__hide-sm">This month</span>
              </div>
              {budgets.slice(0, 3).map((item) => (
                <div className="spend-row" key={item.name}>
                  <span className="spend-row__icon">
                    <Wallet />
                  </span>
                  <div className="spend-row__body">
                    <div className="spend-row__top">
                      <b>{item.name}</b>
                      <span className="num">
                        {naira(item.spent)} / {naira(item.limit)}
                      </span>
                    </div>
                    <div className="meter">
                      <div
                        className={`meter__fill ${
                          percent(item.spent, item.limit) >= 90
                            ? "meter__fill--warn"
                            : "meter__fill--mint"
                        }`}
                        style={{ width: `${percent(item.spent, item.limit)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="dash-card">
              <div className="dash-card__head">
                <h4>Recent transactions</h4>
                <span>Nov</span>
              </div>
              {transactions.slice(0, 4).map((tx) => {
                const Icon = txIcon[tx.icon];
                return (
                  <div className="tx-row" key={tx.name}>
                    <span
                      className={`tx-row__icon ${tx.kind === "in" ? "tx-row__icon--mint" : ""}`}
                    >
                      <Icon />
                    </span>
                    <div className="tx-row__body">
                      <b>{tx.name}</b>
                      <span>{tx.meta}</span>
                      {tx.kind === "move" ? <span className="tx-tag">Transfer</span> : null}
                    </div>
                    <span
                      className={`tx-row__amount ${
                        tx.kind === "in"
                          ? "tx-row__amount--in"
                          : tx.kind === "move"
                            ? "tx-row__amount--move"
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
        </div>
      </div>
      <p className="sr-only">
        Illustrative MoniDey dashboard with a sample balance of {naira(monthOverview.balance)},
        monthly cash flow, category spending and recent transactions.
      </p>
    </div>
  );
}
