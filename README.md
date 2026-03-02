# 📦 Inventory Management Tracker

A command-line Inventory Management System (CMS) built with Node.js, PostgreSQL, and Inquirer. This application allows store owners and managers to view and manage products, suppliers, and stock levels through an intuitive CLI interface.

---

## 📋 Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)
- [Walkthrough Video](#walkthrough-video)
- [License](#license)

---

## ✨ Features

- **View all products** - Display a formatted table of all products with supplier names
- **View low inventory** - Filter products with stock below a specified threshold
- **View all suppliers** - Display all supplier information
- **Add a product** - Create new products with name, category, price, quantity, and supplier
- **Add a supplier** - Register new suppliers with contact information
- **Restock a product** - Increase product quantity
- **Record a sale** - Decrease product quantity (with validation to prevent negative stock)
- **Update a product** - Modify price, category, or supplier
- **Delete a product** - Remove products from the database

---

## 🛠 Technologies Used

- **Node.js** - JavaScript runtime environment
- **PostgreSQL** - Relational database management system
- **pg (node-postgres)** - PostgreSQL client for Node.js
- **Inquirer v8.2.4** - Interactive command-line interface

---

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/inventory-tracker.git
   cd inventory-tracker
   ```
2. Install node dependencies
```bash

npm install inquirer@8.2.4 pg 
```

3. Set up Postgresql
```bash
psql -U postgres

CREATE USER username WITH PASSWORD 'your_pw';
CREATE DATABASE database_name OWNER username;
\q
```

4. Run Schema and seeds
```bash
psql -U username -d database -f db/schema.sql
psql -U username -d database -f db/seeds.sql
,,,

5. Configure DB connnection

Update credentials in `src/queries.js`:

```bash
const pool = new Pool({
  user: 'your_username',
  password: 'your_password',
  host: 'localhost',
  database: 'inventory_db',
  port: 5432
});
```

# To Use

Run this command:

```bash

node src/index.js

```


You will be presented with a menu of options:


```bash

📦 ═════════════════════════════════════
   INVENTORY MANAGEMENT TRACKER
═════════════════════════════════════ 📦

? What would you like to do?
  📦 View all products
  ⚠️  View low inventory
  🏭 View all suppliers
  ─────────────────────
  ➕ Add a product
  🏭 Add a supplier
  ─────────────────────
  📥 Restock a product
  💰 Record a sale
  ✏️  Update a product
  🗑️  Delete a product
  ─────────────────────
  🚪 Exit
```


Demo video:

Coming soon!
