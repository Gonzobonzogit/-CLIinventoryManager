--Inventory management

--Drop tabels if they already exist(clean dev workflow)
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS suppliers;

--Creating Suppliers
CREATE TABLE suppliers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(60) UNIQUE NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(12)
);

--Creating Product list
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(60) UNIQUE NOT NULL,
    category VARCHAR(40) NOT NULL,
    pric MONEY(10) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    supplier_id INTEGER REFERENCES supplier(id) ON DELETE SET NULL;
    );

    