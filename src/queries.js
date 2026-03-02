//JavaScript SQL quieries

const { Pool } = require('pg');


//Postgres configuration
const pool = new Pool({
    user: 'gonzo',
    password: 'SKAÐåm®ül',
    host: 'localhost',
    database: 'inventory_management',
    port: 5432
});

pool.connect()
    .then(() => console.log('Connected to PostgreSQL'))
    .catch(err => console.error('Connection error:', err));


async function getAllSuppliers(){
    const result = await pool.query('SELECT * FROM suppliers ORDER BY id');
    return result.rows;
}


async function addSupplier(name, email, phone){
    const query = `
        INSERT INTO suppliers (name, email, phone)
        VALUES ($1, $2, $3)
        RETURNING *
    `;

    const add = await pool.query(query, [name, email, phone]);
    return add.rows[0];
}

//Product Queries

async function getAllProducts(){
    const query = `
        SELECT *, s.name AS supplier_name
         FROM products p
         LEFT JOIN suppliers s
         ON p.supplier_id = s.id
         ORDER BY p.id
    `;
    const result = await pool.query(query);
    return result.rows;
}

// LOW STOCK
async function getLowStock(threshold = 5){
    const query = `
        SELECT *
        FROM products AS p
        LEFT JOIN suppliers s ON p.supplier_id = s.id 
        WHERE p.quantity < $1
        ORDER BY p.quantity
    `;

    const result = await pool.query(query, [threshold]);
    return result.rows;
}

//New products
const addProduct = async(name, category, price, quantity, supplierId) => {
    const query = `
        INSERT INTO products(name, category, price, quantity, supplier_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;

    const result = await pool.query(query, [name, category, price, quantity, supplierId]);
    return result.rows[0];
} 


//Stock the shelves
const refillProducts  = async(productId, amount) => {
    const query = `
        UPDATE products
        SET quantity = quantity + $1
        WHERE id = $2
        RETURNING *
    `;

    const result = await pool.query(query,[amount, productId]);
    return result.rows[0];
}


//Sale completed?
const recordSale = async(productId, amount) => {
    const checkStock = await pool.query(
        'SELECT id, name, quantity FROM products WHERE id = $1',[productId]
    );
    const soldProduct = checkStock.rows[0];
    if(soldProduct.quantity >= amount){
        const sale = await pool.query(
            `UPDATE products
             SET quantity = quantity -$1
             WHERE id = $2
             RETURNING *`,
             [amount, productId]
        );
        return sale.rows[0];    
    }else {
        throw new Error(`Not enough stock! Only ${soldProduct.quantity} units left.`)
    }
}

//Product update
const updateProduct = async(productId, updates) => {
    const fields =[];
    const values = [productId];
    let paramCount = 2;

    if(updates.price !== undefined){
        fields.push(`price = $${paramCount++}`);
        values.push(updates.price);
    }

    if(updates.category !== undefined){
        fields.push(`category = $${paramCount++}`);
        values.push(updates.category);
    }

    if(updates.supplierId !== undefined){
        fields.push(`supplier_id = $${paramCount++}`);
        values.push(updates.supplierId);
    }

    if(fields.length === 0){
        throw new Error('No fields to Update');
    }

    const query = `
        UPDATE products
        SET ${fields.join(',')}
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query,values);
    return result.rows[0];
}

//Delete a product
const removeProduct = async(productId) => {
    const query = 'DELETE FROM products WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [productId]);
    return result.rows[0];
}


//Export everything!
module.exports = {
    getAllSuppliers,
    addSupplier,
    getAllProducts,
    addProduct,
    getLowStock,
    refillProducts,
    recordSale,
    updateProduct,
    removeProduct
};