let budgetValue = 0;
let totalExpensesValue = 0;
let balanceColor = "green";

const expenseEntries = [
  ["groceries", 33],
  ["restaurants", 50],
  ["transport", 12],
  ["home", 70],
  ["subscriptions", 14],
  ["groceries", 28],
  ["subscriptions", 12],
];

// calculate the total expenses
for (const expense of expenseEntries) {
  totalExpensesValue += expense[1];

  console.log("Valor total de los gastos: " + totalExpensesValue);
}
function calculateAverageExpense() {
  if (expenseEntries.length === 0) {
    return 0;
  }

  return totalExpensesValue / expenseEntries.length;
}
function calculateBalance() {
  return budgetValue - totalExpensesValue;
}
function updateBalanceColor() {
  const balance = calculateBalance();

  if (balance < 0) {
    balanceColor = "red";
  } else if (balance < budgetValue * 0.25) {
    balanceColor = "orange";
  } else {
    balanceColor = "green";
  }
}
function calculateCategoryExpenses(category) {
  let total = 0;

  for (const expense of expenseEntries) {
    if (expense[0] === category) {
      total += expense[1];
    }
  }

  return total;
}
const categories = [
  "groceries",
  "restaurants",
  "transport",
  "home",
  "subscriptions",
];
function calculateLargestCategory() {
  const categoriesData = [];

  for (const category of categories) {
    categoriesData.push([category, calculateCategoryExpenses(category)]);
  }

  let largestCategory = categoriesData[0][0];
  let largestAmount = categoriesData[0][1];

  for (const categoryData of categoriesData) {
    if (categoryData[1] > largestAmount) {
      largestAmount = categoryData[1];
      largestCategory = categoryData[0];
    }
  }

  return largestCategory;
}
function addExpenseEntry(expenseEntry) {
  expenseEntries.push(expenseEntry);
  totalExpensesValue += expenseEntry[1];
}
