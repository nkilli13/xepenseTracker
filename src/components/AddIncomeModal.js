
import { useState } from "react";

function AddIncomeModal({ onClose, onSubmit }) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return;
    }

    onSubmit({
      amount: numericAmount,
      description: description.trim() || "Income",
      category: "Income",
      type: "income",
      date: new Date().toISOString().slice(0, 10),
    });

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Add Income</h2>
          <button type="button" className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Income Amount</label>
          <input
            type="number"
            placeholder="Income Amount"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            min="0.01"
            step="0.01"
            required
          />

          <label>Income Source</label>
          <input
            type="text"
            placeholder="Enter income source"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-button">
              Add Balance
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIncomeModal;
