
import { formatCurrency } from "../utils/expenseUtils";

function TransactionItem({ transaction, onEdit, onDelete }) {
  const isIncome = transaction.type === "income";

  return (
    <div className="transaction-item">
      <div className="transaction-icon">
        {isIncome ? "💰" : "🛒"}
      </div>

      <div className="transaction-details">
        <h3>{transaction.description}</h3>

        <p>
          {transaction.category} · {transaction.date}
        </p>
      </div>

      <div className="transaction-actions">
        <strong className={isIncome ? "positive" : "negative"}>
          {isIncome ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </strong>

        <button
          className="edit-button"
          onClick={() => onEdit(transaction)}
          aria-label={`Edit ${transaction.description}`}
        >
          Edit
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(transaction.id)}
          aria-label={`Delete ${transaction.description}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TransactionItem;
