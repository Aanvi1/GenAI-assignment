import { tool } from "langchain";
import { z } from "zod";

// Starter expense data provided in Assignment 05.
export const expenses = [
  { id: 1, category: "food", amount: 450 },
  { id: 2, category: "travel", amount: 1200 },
  { id: 3, category: "shopping", amount: 2500 },
  { id: 4, category: "food", amount: 800 },
  { id: 5, category: "entertainment", amount: 1500 },
  { id: 6, category: "travel", amount: 600 },
  { id: 7, category: "food", amount: 950 },
  { id: 8, category: "shopping", amount: 3000 },
  { id: 9, category: "utilities", amount: 1800 },
  { id: 10, category: "entertainment", amount: 700 },
];

export const monthlyBudget = 20000;

// 1. Calculate total expenses.
export function getTotalExpenses() {
  return expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );
}

// 2. Calculate expenses for a specific category.
export function getCategoryExpenses(category) {
  const normalizedCategory = category.toLowerCase().trim();

  const matchingExpenses = expenses.filter(
    (expense) => expense.category === normalizedCategory
  );

  if (matchingExpenses.length === 0) {
    return {
      category: normalizedCategory,
      found: false,
      message: `No recorded expenses found for the category "${category}".`,
    };
  }

  const total = matchingExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return {
    category: normalizedCategory,
    found: true,
    total,
  };
}

// 3. Group expenses by category.
export function getExpenseBreakdown() {
  return expenses.reduce((breakdown, expense) => {
    breakdown[expense.category] =
      (breakdown[expense.category] || 0) + expense.amount;

    return breakdown;
  }, {});
}

// 4. Calculate budget status.
export function getBudgetStatus() {
  const totalSpent = getTotalExpenses();
  const remainingBudget = monthlyBudget - totalSpent;

  return {
    monthlyBudget,
    totalSpent,
    remainingBudget,
    status:
      remainingBudget >= 0
        ? "Within budget"
        : "Over budget",
  };
}

// Custom LangChain Tool 1: Total expenses.
export const totalExpensesTool = tool(
  async () => {
    console.log("[TOOL EXECUTED] get_total_expenses");

    return {
      totalExpenses: getTotalExpenses(),
      currency: "INR",
    };
  },
  {
    name: "get_total_expenses",
    description:
      "Calculates and returns the total amount spent across all recorded expenses. Use this when the user asks how much they have spent overall.",
    schema: z.object({}),
  }
);

// Custom LangChain Tool 2: Category expenses.
export const categoryExpensesTool = tool(
  async ({ category }) => {
    console.log(
      `[TOOL EXECUTED] get_category_expenses | category: ${category}`
    );

    return getCategoryExpenses(category);
  },
  {
    name: "get_category_expenses",
    description:
      "Retrieves the total spending for a specific expense category such as food, travel, shopping, entertainment or utilities. Use this when the user asks about spending on a particular category. Returns a not-found result for unrecorded categories.",
    schema: z.object({
      category: z
        .string()
        .min(1)
        .describe(
          "The expense category to look up, such as food, travel, shopping, entertainment or utilities."
        ),
    }),
  }
);

// Custom LangChain Tool 3: Expense breakdown.
export const expenseBreakdownTool = tool(
  async () => {
    console.log("[TOOL EXECUTED] get_expense_breakdown");

    return getExpenseBreakdown();
  },
  {
    name: "get_expense_breakdown",
    description:
      "Returns spending grouped by category. Use this to compare categories, identify the highest spending category and provide data-grounded spending suggestions.",
    schema: z.object({}),
  }
);

// Custom LangChain Tool 4: Budget status.
export const budgetStatusTool = tool(
  async () => {
    console.log("[TOOL EXECUTED] get_budget_status");

    return getBudgetStatus();
  },
  {
    name: "get_budget_status",
    description:
      "Calculates the monthly budget, total spending, remaining budget and budget status. Use this when the user asks about their budget or how much money they have left.",
    schema: z.object({}),
  }
);