/**
 * Editable content for the About page.
 * Placeholder fields are marked and should be supplied by the MoniDey team.
 * Do not invent company details here.
 */

export const aboutContent = {
  intro:
    "MoniDey is a personal finance companion for people who want a calmer, more intentional relationship with their everyday money.",

  story: [
    "Most people do not lack information about their money. They have bank alerts, transfer receipts, a notes app and a rough sense of what the month costs. What they lack is one clear view.",
    "MoniDey started from that gap. Everyday money is made of small decisions: a market run, a ride, data, a bill that arrives sooner than expected. On their own, each one is easy to forget. Together, they explain the month.",
    "So the product is built around four questions: What is happening with my money? Where is it going? Am I staying within my limits? Am I making progress toward what matters? Every screen answers at least one of them.",
  ],

  beliefs: [
    {
      title: "Clarity is the first feature",
      text: "The dashboard exists so you can understand your position without doing arithmetic. Everything else builds on that.",
    },
    {
      title: "Restraint is part of the design",
      text: "No streaks, no confetti, no pressure to spend. A finance app should feel calm after the first week, not louder.",
    },
    {
      title: "Honest language, always",
      text: "Transfers are not income. A budget limit is not a guarantee. The product describes what it does, and nothing more.",
    },
    {
      title: "Your records are personal",
      text: "MoniDey is designed around your own financial records. Advertising is not the business model, and the product is not built to share your numbers.",
    },
  ],

  audience: [
    {
      title: "People with a monthly rhythm",
      text: "Salary or irregular income, rent, transport, family responsibilities. The month is the unit that matters.",
    },
    {
      title: "First-time budgeters",
      text: "Anyone who has tried a spreadsheet and found it heavier than the problem. Simple limits are enough to start.",
    },
    {
      title: "Savers with a purpose",
      text: "People putting money aside for a cushion, a laptop, school fees or a move, who want to see progress clearly.",
    },
  ],

  /** Owner-supplied details. Keep placeholders until the team confirms them. */
  facts: [
    { label: "Product", value: "MoniDey, a personal finance management app" },
    { label: "Focus", value: "Everyday spending, budgets and savings goals" },
    { label: "First market", value: "Nigeria, with naira as the starting currency" },
    { label: "Stage", value: "In development. Early access requests are open." },
    { label: "Company", value: "TO BE SUPPLIED" },
    { label: "Contact", value: "TO BE SUPPLIED" },
  ],

  editorialNote:
    "Company details, team information and launch plans are supplied by the MoniDey team. This page shows a placeholder until those details are confirmed.",
} as const;
