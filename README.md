# 📈 Real-Time Stock Market Dashboard

A modern **Real-Time Stock Market Dashboard** built using **React**, **Vite**, and **Firebase Firestore**. The application allows users to manage stock data with instant real-time synchronization powered by Firestore.

---

## 🚀 Features

- 📊 View all stocks in real time
- ➕ Add new stocks
- ✏️ Update stock prices
- 🗑️ Delete stocks
- 🔍 Search stocks by company name
- 🟢 Green indicator for price increase
- 🔴 Red indicator for price decrease
- ⚡ Real-time updates using Firestore `onSnapshot()`
- 📱 Responsive and modern UI

---

## 🛠️ Tech Stack

- React
- Vite
- Firebase Firestore
- JavaScript (ES6+)
- CSS3

---

## 📂 Project Structure

```
src/
│── components/
│   ├── AddStock.jsx
│   ├── SearchBar.jsx
│   ├── StockCard.jsx
│   └── StockList.jsx
│
│── firebase.js
│── App.jsx
│── App.css
│── index.css
│── main.jsx
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/stock-market-dashboard.git
```

### 2. Navigate to the project

```bash
cd stock-market-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

---

## 🔥 Firebase Setup

1. Create a Firebase project.
2. Enable **Cloud Firestore**.
3. Create a Web App.
4. Copy your Firebase configuration.
5. Replace the configuration inside:

```
src/firebase.js
```

Example:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

---

## 📌 Firestore Collection

Collection Name:

```
stocks
```

Each document contains:

```javascript
{
  company: "TCS",
  price: 3500,
  previousPrice: 3450,
  createdAt: Timestamp
}
```

---

## 🎯 Application Features

- Add a stock with company name and price.
- Update stock prices with automatic price difference tracking.
- Delete stocks instantly.
- Search companies in real time.
- Automatic UI updates without refreshing the page.

---

## ▶️ Available Scripts

```bash
npm run dev
```

Starts the development server.

```bash
npm run build
```

Builds the application for production.

```bash
npm run preview
```

Previews the production build locally.

---

## 📸 Preview

<img width="100%" alt="Stock Dashboard Preview" src="preview.png"/>

*(Replace `preview.png` with a screenshot of your application after adding one to the repository.)*

---

## 👨‍💻 Author

**Karthik Agrawal**

GitHub: https://github.com/your-username

---

## 📄 License

This project is licensed under the MIT License.
