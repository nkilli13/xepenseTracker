
import { useEffect, useState } from "react";

import Header from "./components/Header";
import WalletBalance from "./components/WalletBalance";
import ExpensesSummary from "./components/ExpensesSummary";
import AddIncomeModal from "./components/AddIncomeModal";
import AddExpenseModal from "./components/AddExpenseModal";
import ExpenseChart from "./components/ExpenseChart";
import RecentTransactions from "./components/RecentTransactions";
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateWalletBalance,
  getCategoryExpenses,
} from "./utils/expenseUtils";

import "./App.css";

const STORAGE_KEY = "expense-tracker-transactions";

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const savedTransactions = localStorage.getItem(STORAGE_KEY);
      return savedTransactions ? JSON.parse(savedTransactions) : [];
    } catch {
      return [];
    }
  });

  const [activeModal, setActiveModal] = useState(null);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const walletBalance = calculateWalletBalance(transactions);
  const categoryExpenses = getCategoryExpenses(transactions);

  const addTransaction = (data) => {
    const newTransaction = {
      ...data,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: new Date().toLocaleDateString("en-IN"),
      createdAt: Date.now(),
    };

    setTransactions((previous) => [
      ...previous,
      newTransaction,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const editTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setActiveModal("edit");
  };

  const updateTransaction = (updatedData) => {
    setTransactions((previous) =>
      previous.map((item) =>
        item.id === editingTransaction.id
          ? { ...item, ...updatedData }
          : item
      )
    );

    setEditingTransaction(null);
    setActiveModal(null);
  };

  const closeModal = () => {
    setActiveModal(null);
    setEditingTransaction(null);
  };

  return (
    <div className="app-container">
      <Header />

      <main className="dashboard">
        <div className="summary-container">
          <WalletBalance
            balance={walletBalance}
            onAddIncome={() => setActiveModal("income")}
          />

          <ExpensesSummary
            totalExpenses={totalExpenses}
            onAddExpense={() => setActiveModal("expense")}
          />
        </div>

        <ExpenseChart categoryExpenses={categoryExpenses} />

        <RecentTransactions transactions={transactions} onEdit={editTransaction} onDelete={deleteTransaction}/>

        {activeModal === "income" && (
          <AddIncomeModal
            onClose={closeModal}
            onSubmit={addTransaction}
          />
        )}

        {activeModal === "expense" && (
          <AddExpenseModal
            onClose={closeModal}
            onSubmit={addTransaction}
          />
        )}

        {activeModal === "edit" && editingTransaction && (
          <EditTransactionModal
            transaction={editingTransaction}
            onClose={closeModal}
            onSubmit={updateTransaction}
          />
        )}
      </main>
    </div>
  );
}

function EditTransactionModal({ transaction, onClose, onSubmit }) {
  const [amount, setAmount] = useState(String(transaction.amount));
  const [description, setDescription] = useState(transaction.description);
  const [category, setCategory] = useState(transaction.category);

  const handleSubmit = (event) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0 ||
      !description.trim()
    ) {
      return;
    }

    onSubmit({
      amount: numericAmount,
      description: description.trim(),
      category,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Edit Transaction</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Description</label>
          <input
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />

          <label>Amount</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />

          <label>Category</label>
          <input
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
          />

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-button">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;

