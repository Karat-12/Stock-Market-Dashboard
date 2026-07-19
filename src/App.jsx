import { useState, useEffect } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";
import AddStock from "./components/AddStock";
import SearchBar from "./components/SearchBar";
import StockList from "./components/StockList";
import "./App.css";

function App() {
  const [stocks, setStocks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Real-time listener — the only place onSnapshot is used
  useEffect(() => {
    const q = query(collection(db, "stocks"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setStocks(data);
        setLoading(false);
      },
      (err) => {
        console.error("Firestore error:", err);
        setError("Failed to load stocks. Please try again.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Add a new stock document
  const handleAdd = async (company, price) => {
    const parsedPrice = parseFloat(price);
    try {
      await addDoc(collection(db, "stocks"), {
        company: company.trim(),
        price: parsedPrice,
        previousPrice: parsedPrice,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Error adding stock:", err);
      setError("Failed to add stock. Please try again.");
    }
  };

  // Update price — shift current price to previousPrice
  const handleUpdate = async (id, newPrice) => {
    const parsedPrice = parseFloat(newPrice);
    const stock = stocks.find((s) => s.id === id);
    if (!stock) return;

    try {
      await updateDoc(doc(db, "stocks", id), {
        previousPrice: stock.price,
        price: parsedPrice,
      });
    } catch (err) {
      console.error("Error updating stock:", err);
      setError("Failed to update stock. Please try again.");
    }
  };

  // Delete a stock document
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "stocks", id));
    } catch (err) {
      console.error("Error deleting stock:", err);
      setError("Failed to delete stock. Please try again.");
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">📈 Stock Market Dashboard</h1>
        <p className="app-subtitle">Real-time portfolio tracker</p>
      </header>

      <main className="app-main">
        <div className="app-controls">
          <AddStock onAdd={handleAdd} />
          <SearchBar onSearch={setSearchQuery} />
        </div>

        {error && (
          <div className="error-banner" role="alert">
            {error}
            <button
              className="error-dismiss"
              onClick={() => setError(null)}
              aria-label="Dismiss error"
            >
              ✕
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading" aria-live="polite">
            Loading stocks…
          </div>
        ) : (
          <StockList
            stocks={stocks}
            searchQuery={searchQuery}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
}

export default App;
