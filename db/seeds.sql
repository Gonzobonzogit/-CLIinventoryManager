--Test inventory supplies

--test suppliers
INSERT INTO suppliers (name, email, phone) VALUES
('TechSupply Co.', 'sales@techsupply.com', '555-0100'),
('Global Ordance', 'support@go.com', '555-0300'),
('Prime Distro', 'contact@primed.com', '555-1111');



--test products
INSERT INTO products (name, category, price, quantity, supplier_id) VALUES
('Laptop Cooler', 'electronics', 59.99, 10, 1),
('Thunderbolt dock', 'electronics', 89.99, 05, 1),
('M-lock foregrip', 'furniture/firearms', 29.99, 20, 2),
('Ak sight adjuster', 'tools', 25.89, 30, 2),
('Arch linux commands', 'books', 9.99, 5, 3),
('20-in-1 distro install usb', 'electronics', 20.99, 3, 3),
('TenkeyLess Keyboard', 'electronics', 69.99, 10, 1),
('AKOU T-shirt', 'Clothing', 15.99, 2, 2); 