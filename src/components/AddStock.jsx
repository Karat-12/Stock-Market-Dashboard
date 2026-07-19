import { useState } from "react";

function AddStock({ onAdd }) {
  const [company, setCompany] = useState("");
  const [price, setPrice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldError, setFieldError] = useState("");

  const validate = () => {
    if (!company.trim()) return "Company name is required.";
    if (!price || isNaN(price) || parseFloat(price) <= 0)
      return "Please enter a valid price greater than 0.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setFieldError(error);
      return;
    }
    setFieldError("");
    setSubmitting(true);
    await onAdd(company, price);
    setCompany("");
    setPrice("");
    setSubmitting(false);
  };

  return (
    <form className="add-stock-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">Add Stock</h2>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="company-input" className="form-label">
            Company Name
          </label>
          <input
            id="company-input"
            type="text"
            className="form-input"
            placeholder="e.g. Apple Inc."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            disabled={submitting}
            autoComplete="off"
          />
        </div>

        <div className="form-field">
          <label htmlFor="price-input" className="form-label">
            Price ($)
          </label>
          <input
            id="price-input"
            type="number"
            className="form-input"
            placeholder="e.g. 182.50"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={submitting}
            min="0.01"
            step="any"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? "Adding…" : "Add Stock"}
        </button>
      </div>

      {fieldError && (
        <p className="field-error" role="alert">
          {fieldError}
        </p>
      )}
    </form>
  );
}

export default AddStock;
