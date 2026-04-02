# 💰 Finance Dashboard UI

A clean and interactive finance dashboard built using React and Tailwind CSS. This application helps users track financial activity, visualize spending patterns, and manage transactions with a role-based interface.

---

## 🚀 Features

### 📊 Dashboard Overview

* Displays Total Balance, Income, and Expenses
* Line chart for financial trends over time
* Pie chart for spending breakdown by category

### 📋 Transactions

* View list of transactions with date, category, amount, and type
* Search and filter transactions
* Add new transactions (Admin only)
* Delete transactions (Admin only)

### 🔐 Role-Based UI

* **Viewer** → Can only view data
* **Admin** → Can add and delete transactions

### 📈 Insights

* Highlights highest spending category
* Shows total expenses summary

### 💾 Data Persistence

* Data is stored in browser using localStorage

### 🎨 UI/UX Enhancements

* Clean and modern UI using Tailwind CSS
* Responsive design (works on different screen sizes)
* Hover effects and smooth transitions
* Dark mode toggle

---

## 🛠️ Tech Stack

* React (Vite)
* Tailwind CSS
* Recharts
* JavaScript

---

## 📂 Project Structure

```
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── Transactions.jsx
│   │   ├── Insights.jsx
│   │   ├── RoleSwitcher.jsx
│   │   ├── SummaryCards.jsx
│   │   └── Charts.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── postcss.config.js
```


---

## ⚙️ Installation & Setup

1. Clone the repository
   git clone https://github.com/yourusername/finance-dashboard.git

2. Navigate to project folder
   cd finance-dashboard

3. Install dependencies
   npm install

4. Run the project
   npm run dev



---

## 💡 Approach

* Built using component-based architecture in React
* Managed state using useState and localStorage
* Implemented role-based UI logic without backend
* Used charts to visualize financial data
* Focused on clean design and user-friendly experience

---

## 🧠 Future Improvements

* Edit transaction functionality
* Advanced filtering (date/category)
* Export data (CSV/JSON)
* Backend integration
* User authentication

---

## 👩‍💻 Author

Rim Patel
B.Tech CSE | Frontend Developer

---

## ⭐ If you like this project, give it a star!
