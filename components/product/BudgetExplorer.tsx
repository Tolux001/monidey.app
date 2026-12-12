"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { budgets, budgetTotal, naira, percent } from "@/lib/sample-data";

export function BudgetExplorer() {
  const [active, setActive] = useState(budgets[0].name);
  const reduce = useReducedMotion();
  const current = budgets.find((item) => item.name === active) ?? budgets[0];
  const used = percent(current.spent, current.limit);
  const remaining = current.limit - current.spent;
  const totalUsed = percent(budgetTotal.spent, budgetTotal.limit);

  return (
    <div className="budget-panel">
      <div className="budget-panel__head">
        <div>
          <p className="budget-panel__label">November budget</p>
          <p className="budget-panel__total num">
            {naira(budgetTotal.spent)} <em>of {naira(budgetTotal.limit)}</em>
          </p>
        </div>
        <span className="tag">{totalUsed}% used</span>
      </div>

      <div className="budget-list" role="group" aria-label="Sample budget categories">
        {budgets.map((item) => {
          const pct = percent(item.spent, item.limit);
          return (
            <button
              type="button"
              key={item.name}
              className="budget-row"
              data-active={item.name === active ? "true" : "false"}
              aria-pressed={item.name === active}
              onClick={() => setActive(item.name)}
            >
              <span className="budget-row__top">
                <span className="budget-row__name">
                  <i aria-hidden="true" />
                  {item.name}
                </span>
                <span className="budget-row__figures num">
                  <b>{naira(item.spent)}</b> / {naira(item.limit)}
                </span>
              </span>
              <span className="meter" style={{ display: "block" }}>
                <span
                  className={`meter__fill ${
                    pct >= 90 ? "meter__fill--warn" : "meter__fill--mint"
                  }`}
                  style={{ display: "block", width: `${pct}%` }}
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="budget-detail" aria-live="polite">
        <motion.div
          key={current.name}
          initial={reduce ? false : { opacity: 0.35, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <div className="budget-detail__top">
            <span className="budget-detail__title">{current.name}</span>
            <span className="budget-detail__pct num">{used}% used</span>
          </div>
          <div className="budget-detail__amounts">
            <span className="num">
              {naira(current.spent)} / {naira(current.limit)}
            </span>
            <span>
              <strong className="num">{naira(remaining)}</strong> remaining
            </span>
          </div>
          <div className="meter">
            <div className="meter__fill" style={{ width: `${used}%` }} />
          </div>
        </motion.div>
      </div>
      <p className="sample-note" style={{ marginTop: "0.75rem" }}>
        Sample data. Select a category to see its detail.
      </p>
    </div>
  );
}
