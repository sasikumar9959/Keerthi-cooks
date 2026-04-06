const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


dotenv.config();

const app = express();

// Configure CORS for production (Vercel frontend)
app.use(cors({
  origin: '*', // For now, we'll allow all. In production, we can restrict this to the Vercel URL.
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// ─── MySQL Connection Pool ───────────────────────────────────────────────────
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '@@Sasi4@@',
  database: process.env.DB_NAME || 'user',
  waitForConnections: true,
  connectionLimit: 10,
});

// Test connection on startup
pool.getConnection()
  .then(conn => {
    console.log('✅ MySQL connected to database:', process.env.DB_NAME || 'user');
    conn.release();
  })
  .catch(err => {
    console.error('❌ MySQL connection failed:', err.message);
  });

// ─── Create Tables if Not Exists ─────────────────────────────────────────────
async function ensureTable() {
  // Create logindetails table
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS logindetails (
      fullname VARCHAR(100),
      email VARCHAR(40) PRIMARY KEY,
      Pass VARCHAR(100),
      DeliveryAddress VARCHAR(100)
    )
  `);
  console.log('✅ Table logindetails ready.');

  // Create orders table with all columns from the start
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      Fullname VARCHAR(100),
      Delivaryaddress VARCHAR(200),
      pincode INT,
      landmark VARCHAR(100),
      payment_method VARCHAR(30),
      total_amount DECIMAL(10,2),
      items TEXT,
      order_status VARCHAR(50) DEFAULT 'Preparing',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('✅ Table orders ready.');

  // Also ensure any missing columns in case table existed before
  const [columns] = await pool.execute(`SHOW COLUMNS FROM orders`);
  const columnNames = columns.map(c => c.Field);

  if (!columnNames.includes('payment_method')) {
    await pool.execute(`ALTER TABLE orders ADD COLUMN payment_method VARCHAR(30)`);
  }
  if (!columnNames.includes('total_amount')) {
    await pool.execute(`ALTER TABLE orders ADD COLUMN total_amount DECIMAL(10,2)`);
  }
  if (!columnNames.includes('items')) {
    await pool.execute(`ALTER TABLE orders ADD COLUMN items TEXT`);
  }
  if (!columnNames.includes('order_status')) {
    await pool.execute(`ALTER TABLE orders ADD COLUMN order_status VARCHAR(50) DEFAULT 'Preparing'`);
  }
  if (!columnNames.includes('created_at')) {
    await pool.execute(`ALTER TABLE orders ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`);
  }

  console.log('✅ Tables verified and ready.');
}
ensureTable().catch(err => {
  console.error('❌ Table setup error:', err.message);
});

// ─── REGISTER ────────────────────────────────────────────────────────────────
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, address } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required.' });
  }

  try {
    // Check if user already exists
    const [rows] = await pool.execute(
      'SELECT email FROM logindetails WHERE email = ?', [email]
    );
    if (rows.length > 0) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert into DB with hashed password
    await pool.execute(
      'INSERT INTO logindetails (fullname, email, Pass, DeliveryAddress) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, address || '']
    );


    // Create JWT token
    const token = jwt.sign({ email, name }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Account created successfully!',
      token,
      user: { name, email, address: address || '' }
    });

  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

// ─── LOGIN ───────────────────────────────────────────────────────────────────
app.post('/api/auth/login', async (req, res) => {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const [rows] = await pool.execute(
      'SELECT * FROM logindetails WHERE email = ?', [identifier]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const user = rows[0];

    // Compare password (support both bcrypt hashes and manual plaintext entries)
    let isMatch = false;
    
    // Quick check if password looks like a bcrypt hash
    if (user.Pass && user.Pass.startsWith('$2')) {
      isMatch = await bcrypt.compare(password, user.Pass);
    } else {
      // Fallback for manually created DB entries
      isMatch = (password === user.Pass);
      
      // Upgrade plain text to hash upon successful login
      if (isMatch) {
        const hashedPassword = await bcrypt.hash(password, 10);
        await pool.execute('UPDATE logindetails SET Pass = ? WHERE email = ?', [hashedPassword, user.email]);
      }
    }

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }


    const token = jwt.sign(
      { email: user.email, name: user.fullname },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful!',
      token,
      user: { name: user.fullname, email: user.email, address: user.DeliveryAddress }
    });

  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// ─── GET USER PROFILE ────────────────────────────────────────────────────────
app.get('/api/auth/profile', async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided.' });

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const [rows] = await pool.execute(
      'SELECT fullname, email, DeliveryAddress FROM logindetails WHERE email = ?',
      [decoded.email]
    );

    if (rows.length === 0) return res.status(404).json({ message: 'User not found.' });

    const u = rows[0];
    res.json({ name: u.fullname, email: u.email, address: u.DeliveryAddress });
  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token.' });
  }
});

// ─── SAVE ORDER TO DATABASE ───────────────────────────────────────────────────
app.post('/api/orders', async (req, res) => {
  const { fullname, address, pincode, landmark, paymentMethod, totalAmount, items } = req.body;

  if (!fullname || !address || !pincode) {
    return res.status(400).json({ message: 'Fullname, address and pincode are required.' });
  }

  try {
    // 🛠️ Robust INSERT query matching user's requested columns exactly
    const [result] = await pool.execute(
      `INSERT INTO orders (Fullname, Delivaryaddress, pincode, landmark, payment_method, total_amount, items)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        fullname,
        address,
        parseInt(pincode) || 0,
        landmark || '',
        paymentMethod || 'COD',
        totalAmount || 0,
        JSON.stringify(items || [])
      ]
    );

    console.log(`✅ Order # ${result.insertId} saved for ${fullname}`);
    res.status(201).json({ 
      success: true,
      message: 'Order saved to MySQL database!',
      orderId: result.insertId 
    });
  } catch (err) {
    console.error('Order save error:', err.message);
    res.status(500).json({ message: 'Failed to save order to database.' });
  }
});

// ─── GET ORDERS FOR A SPECIFIC USER ──────────────────────────────────────────
app.get('/api/orders/user/:email', async (req, res) => {
  const { email } = req.params;
  try {
    // We match by Fullname (or we could add an email column to orders)
    // For now, let's just fetch all orders and we can filter, 
    // but better to add an email column to the orders table for accuracy.
    const [rows] = await pool.execute(
      'SELECT * FROM orders WHERE Fullname = (SELECT fullname FROM logindetails WHERE email = ?) ORDER BY created_at DESC',
      [email]
    );
    res.json(rows);
  } catch (err) {
    console.error('Fetch orders error:', err.message);
    res.status(500).json({ message: 'Failed to fetch user orders.' });
  }
});

// ─── GET ALL ORDERS (for admin / debug) ────────────────────────────────────────
app.get('/api/orders', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders.' });
  }
});

// ─── START SERVER ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
