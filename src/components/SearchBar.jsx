import { useState } from "react";

function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    const query = e.target.value;
    setValue(query);
    onSearch(query);
  };

  const handleClear = () => {
    setValue("");
    onSearch("");
  };

  return (
    <div className="search-bar">
      <label htmlFor="search-input" className="form-label">
        Search Stocks
      </label>
      <div className="search-input-wrapper">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          id="search-input"
          type="text"
          className="form-input search-input"
          placeholder="Search by company name…"
          value={value}
          onChange={handleChange}
          autoComplete="off"
        />
        {value && (
          <button
            type="button"
            className="search-clear"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
