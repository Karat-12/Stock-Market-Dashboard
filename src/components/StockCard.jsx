import { useState } from "react";

function getPriceChange(price, previousPrice) {
  if (price == null || previousPrice == null) return { status: "neutral", diff: 0 };
  const diff = parseFloat((price - previousPrice).toFixed(2));
  if (diff > 0) return { status: "up", diff };
  if (diff < 0) return { status: "down", diff: Math.abs(diff) };
  return { status: "neutral", diff: 0 };
}

function StockCard({ stock, onUpdate, onDelete }) {
  const { id, company, price, previousPrice } = stock;
  const [editing, setEditing] = useState(false);
  const [newPrice, setNewPrice] = useState("");
  const [inputError, setInputError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const { status, diff } = getPriceChange(price, previousPrice);

  const statusConfig = {
    up: {
      label: `🟢 ▲ +${diff}`,
      className: "badge badge--up",
      ariaLabel: `Price increased by ${diff}`,
    },
    down: {
      label: `🔴 ▼ -${diff}`,
      className: "badge badge--down",
      ariaLabel: `Price decreased by ${diff}`,
    },
    neutral: {
      label: "⚪ No Change",
      className: "badge badge--neutral",
      ariaLabel: "No price change",
    },
  };

  const badge = statusConfig[status];

  const handleEditToggle = () => {
    setEditing((prev) => !prev);
    setNewPrice("");
    setInputError("");
  };

  const handleUpdate = async () => {
    if (!newPrice || isNaN(newPrice) || parseFloat(newPrice) <= 0) {
      setInputError("Enter a valid price greater than 0.");
      return;
    }
    setInputError("");
    setUpdating(true);
    await onUpdate(id, newPrice);
    setEditing(false);
    setNewPrice("");
    setUpdating(false);
  };

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(id);
    // Component will unmount via Firestore listener; no need to reset state
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleUpdate();
    if (e.key === "Escape") handleEditToggle();
  };

  return (
    <article className={`stock-card stock-card--${status}`} aria-label={`${company} stock`}>
      <div className="stock-card__header">
        <h3 className="stock-card__company">{company}</h3>
        <span className={badge.className} aria-label={badge.ariaLabel}>
          {badge.label}
        </span>
      </div>

      <div className="stock-card__body">
        <div className="stock-card__prices">
          <div className="price-block">
            <span className="price-label">Current</span>
            <span className="price-value">${parseFloat(price).toFixed(2)}</span>
          </div>
          <div className="price-block">
            <span className="price-label">Previous</span>
            <span className="price-value price-value--prev">
              ${parseFloat(previousPrice).toFixed(2)}
            </span>
          </div>
        </div>

        {editing && (
          <div className="stock-card__edit">
            <input
              type="number"
              className="form-input edit-input"
              placeholder="New price"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              onKeyDown={handleKeyDown}
              min="0.01"
              step="any"
              autoFocus
              aria-label="New price input"
            />
            {inputError && (
              <p className="field-error" role="alert">
                {inputError}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="stock-card__actions">
        {editing ? (
          <>
            <button
              className="btn btn-confirm"
              onClick={handleUpdate}
              disabled={updating}
              aria-label={`Confirm price update for ${company}`}
            >
              {updating ? "Saving…" : "Confirm"}
            </button>
            <button
              className="btn btn-cancel"
              onClick={handleEditToggle}
              disabled={updating}
              aria-label="Cancel update"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            className="btn btn-secondary"
            onClick={handleEditToggle}
            aria-label={`Update price for ${company}`}
          >
            Update Price
          </button>
        )}
        <button
          className="btn btn-danger"
          onClick={handleDelete}
          disabled={deleting}
          aria-label={`Delete ${company}`}
        >
          {deleting ? "Deleting…" : "Delete"}
        </button>
      </div>
    </article>
  );
}

export default StockCard;
