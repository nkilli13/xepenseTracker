
import TransactionItem from "./TransactionItem";

function RecentTransactions({
  transactions,
  onEdit,
  onDelete,
}) {
  const sortedTransactions = [...transactions].sort(
    (a, b) => b.createdAt - a.createdAt
  );

  return (
    <section className="transactions-section">
      <h2>Recent Transactions</h2>

      {sortedTransactions.length === 0 ? (
        <p className="empty-message">
          No transactions yet. Add income or expenses to get started.
        </p>
      ) : (
        <div className="transactions-list">
          {sortedTransactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentTransactions;
