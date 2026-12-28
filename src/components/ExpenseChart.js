
import { formatCurrency } from "../utils/expenseUtils";

const chartColors = [
  "#a020f0",
  "#f5a623",
  "#42a5f5",
  "#e65c8a",
  "#66bb6a",
  "#ff7043",
  "#26a69a",
  "#bdbdbd",
];

function ExpenseChart({ categoryExpenses }) {
  const entries = Object.entries(categoryExpenses);
  const total = entries.reduce(
    (sum, [, amount]) => sum + amount,
    0
  );

  let currentAngle = 0;

  const gradient = entries.length
    ? entries.map(([category, amount], index) => {
        const start = currentAngle;
        const end = start + (amount / total) * 360;

        currentAngle = end;

        return `${chartColors[index % chartColors.length]} ${start}deg ${end}deg`;
      }).join(", ")
    : "#888888 0deg 360deg";

  return (
    <section className="chart-section">
      <h2>Expense Breakdown</h2>

      {entries.length === 0 ? (
        <p className="empty-message">
          No expense data available.
        </p>
      ) : (
        <>
          <div
            className="pie-chart"
            style={{
              background: `conic-gradient(${gradient})`,
            }}
            aria-label={`Total expenses ${formatCurrency(total)}`}
          >
            <div className="chart-center">
              <span>Total</span>
              <strong>{formatCurrency(total)}</strong>
            </div>
          </div>

          <div className="chart-legend">
            {entries.map(([category, amount], index) => (
              <div className="legend-item" key={category}>
                <span
                  className="legend-color"
                  style={{
                    backgroundColor:
                      chartColors[index % chartColors.length],
                  }}
                />

                <span>{category}</span>
                <strong>{formatCurrency(amount)}</strong>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default ExpenseChart;
