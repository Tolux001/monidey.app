/**
 * Illustrative sample data for product visuals.
 * No figure here represents a real MoniDey account.
 */

export type BudgetCategory = {
  name: string;
  spent: number;
  limit: number;
  note: string;
};

export const budgets: BudgetCategory[] = [
  { name: "Food & groceries", spent: 37500, limit: 50000, note: "Market runs and meals" },
  { name: "Transport", spent: 18000, limit: 25000, note: "Fuel, rides and commuting" },
  { name: "Rent & bills", spent: 55000, limit: 60000, note: "Rent share, power and water" },
  { name: "Data & airtime", spent: 9500, limit: 15000, note: "Phone and internet" },
  { name: "Fun & outings", spent: 12000, limit: 20000, note: "Planned treats only" },
];

export const budgetTotal = budgets.reduce(
  (total, item) => ({
    spent: total.spent + item.spent,
    limit: total.limit + item.limit,
  }),
  { spent: 0, limit: 0 },
);

export const monthOverview = {
  balance: 1248500,
  moneyIn: 480000,
  moneyOut: 312400,
  transfers: 85000,
};

export const netFlow = monthOverview.moneyIn - monthOverview.moneyOut;

export type Transaction = {
  name: string;
  meta: string;
  amount: number;
  kind: "in" | "out" | "move";
  icon: "in" | "food" | "transport" | "transfer" | "data" | "bills";
};

export const transactions: Transaction[] = [
  { name: "Salary — MoniCorp", meta: "Nov 25 · Income", amount: 480000, kind: "in", icon: "in" },
  {
    name: "Shoprite Lekki",
    meta: "Nov 24 · Food & groceries",
    amount: 18600,
    kind: "out",
    icon: "food",
  },
  { name: "Uber trip", meta: "Nov 23 · Transport", amount: 4200, kind: "out", icon: "transport" },
  {
    name: "Transfer to savings",
    meta: "Nov 22 · Transfer",
    amount: 85000,
    kind: "move",
    icon: "transfer",
  },
  {
    name: "MTN data bundle",
    meta: "Nov 21 · Data & airtime",
    amount: 5000,
    kind: "out",
    icon: "data",
  },
];

export const cashFlow = [
  { month: "Jun", moneyIn: 420000, moneyOut: 298000 },
  { month: "Jul", moneyIn: 455000, moneyOut: 341000 },
  { month: "Aug", moneyIn: 430000, moneyOut: 305000 },
  { month: "Sep", moneyIn: 472000, moneyOut: 362000 },
  { month: "Oct", moneyIn: 460000, moneyOut: 288000 },
  { month: "Nov", moneyIn: 480000, moneyOut: 312400 },
];

export const goals = [
  {
    name: "Emergency cushion",
    saved: 150000,
    target: 300000,
    contribution: 25000,
  },
  {
    name: "New laptop",
    saved: 240000,
    target: 600000,
    contribution: 20000,
  },
  {
    name: "Rent for next year",
    saved: 380000,
    target: 1200000,
    contribution: 40000,
  },
];

export const naira = (value: number) =>
  `₦${value.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;

export const nairaDecimal = (value: number) =>
  `₦${value.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const percent = (part: number, whole: number) =>
  Math.min(100, Math.round((part / whole) * 100));
