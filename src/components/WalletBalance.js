
import { formatCurrency } from "../utils/expenseUtils";

function WalletBalance({ balance, onAddIncome }) {
  return (
    <section className="summary-card wallet-card">
      <h2>Wallet Balance:</h2>

      <h3 className="income-amount">
        {formatCurrency(balance)}
      </h3>

      <button
        className="action-button income-button"
        onClick={onAddIncome}
      >
        + Add Income
      </button>
    </section>
  );
}

export default WalletBalance;
