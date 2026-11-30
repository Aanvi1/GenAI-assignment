import {
  getTotalExpenses,
  getCategoryExpenses,
  getExpenseBreakdown,
  getBudgetStatus,
} from "./tools.js";

console.log("TEST 1: Total expenses");
console.log(getTotalExpenses());

console.log("\nTEST 2: Food expenses");
console.log(getCategoryExpenses("food"));

console.log("\nTEST 3: Unknown category");
console.log(getCategoryExpenses("rent"));

console.log("\nTEST 4: Expense breakdown");
console.log(getExpenseBreakdown());

console.log("\nTEST 5: Budget status");
console.log(getBudgetStatus());

console.log("\nTEST 6: Category with different casing");
console.log(getCategoryExpenses(" FOOD "));

console.log("\nTEST 7: Budget exceeded calculation");
const budgetStatus = getBudgetStatus();
const proposedExpense = 8000;

console.log({
  proposedExpense,
  remainingBudget: budgetStatus.remainingBudget,
  exceedsBudget:
    proposedExpense > budgetStatus.remainingBudget,
  excessAmount:
    proposedExpense - budgetStatus.remainingBudget,
});