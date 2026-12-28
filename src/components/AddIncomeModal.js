
import { useState } from "react";

function AddIncomeModal({ onClose, onSubmit }) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter an income source.");
      return;
    }

    onSubmit({
      amount: numericAmount,
      description: description.trim(),
      category: "Income",
      type: "income",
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
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Income Amount</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Enter amount"
            value={amount}
            onChange={(event) => {
              setAmount(event.target.value);
              setError("");
            }}
            required
          />

          <label>Income Source</label>
          <input
            type="text"
            placeholder="Enter income source"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setError("");
            }}
            required
          />

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-button">
              Add Income
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIncomeModal;

