# 📊 Finance Dashboard

A modern, highly interactive, and responsive financial dashboard built with Next.js. This application demonstrates advanced frontend concepts including global state management, role-based access control (RBAC), data persistence, and dynamic data visualization.

## ✨ Key Features

* **Role-Based Access Control (RBAC):** Simulated user roles via a top navigation dropdown.
  * **Viewers:** Can analyze data, view charts, and export reports.
  * **Admins:** Gain full CRUD access to Add, Edit, and Delete transactions.
* **Dynamic Visualizations:** Interactive charts built with Recharts that recalculate in real-time.
  * *Balance Trend:* A chronological line chart calculating cumulative balance over time.
  * *Spending Breakdown:* A dynamic pie chart categorizing expenses.
* **Advanced State Management:** Powered by Zustand. Completely eliminates prop-drilling, keeping the UI perfectly synced with the data layer while optimizing re-renders.
* **Data Persistence:** Utilizes Zustand's local storage middleware to ensure user transaction data survives page refreshes.
* **Asynchronous Operations:** Simulates real-world API latency with asynchronous state updates and disabled loading UI states during data mutation.
* **Smart Filtering:** Instantly filter the transaction data table by Text Search, Category, or Type (Income/Expense).
* **Export to CSV:** One-click client-side data export of the currently filtered transaction view.
* **Modern UX/UI:** * Native Dark/Light mode toggle
  * Toast notifications via Sonner
  * Graceful empty states for charts and tables
  * Fully responsive mobile-first design using Tailwind CSS

## 🛠️ Tech Stack

* **Framework:** Next.js 15 (React 19)
* **Styling:** Tailwind CSS
* **UI Component Library:** shadcn/ui
* **Global State:** Zustand
* **Data Visualization:** Recharts
* **Icons:** Lucide React

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites
Make sure you have Node.js installed (v18 or higher recommended).

### Installation

1. Clone the repository:
```bash
git clone [https://github.com/gdevansh16082004/Finance-dashboard.git](https://github.com/gdevansh16082004/Finance-dashboard.git)