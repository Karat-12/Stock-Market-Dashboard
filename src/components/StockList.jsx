import StockCard from "./StockCard";

function StockList({ stocks, searchQuery, onUpdate, onDelete }) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = query
    ? stocks.filter((stock) =>
        stock.company.toLowerCase().includes(query)
      )
    : stocks;

  if (stocks.length === 0) {
    return (
      <p className="empty-state" aria-live="polite">
        No stocks found. Add your first stock above.
      </p>
    );
  }

  if (filtered.length === 0) {
    return (
      <p className="empty-state" aria-live="polite">
        No stocks found.
      </p>
    );
  }

  return (
    <ul className="stock-list" aria-label="Stock list">
      {filtered.map((stock) => (
        <li key={stock.id}>
          <StockCard
            stock={stock}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  );
}

export default StockList;
