
import { formatCurrency } from "../utils/expenseUtils";

function ExpensesSummary({ totalExpenses, onAddExpense }) {
  return (
    <section className="summary-card expenses-card">
      <h2>Expenses:</h2>

      <h3 className="expense-amount">
        {formatCurrency(totalExpenses)}
      </h3>

      <button
        className="action-button expense-button"
        onClick={onAddExpense}
      >
        + Add Expense
      </button>
    </section>
  );
}

export default ExpensesSummary;
