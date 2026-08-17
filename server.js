const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const fsPromises = require('fs/promises');
const path = require('path');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const { getCollection } = require('./db');
const { uploadToCloudinary } = require('./cloudinary');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const app = express();
const rootDir = path.join(__dirname);
const allowedOrigins = (process.env.CORS_ORIGIN || '*')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const dataDir = path.join(rootDir, 'data');
const uploadsDir = path.join(rootDir, 'uploads');
const productsFile = path.join(dataDir, 'products.json');
const ordersFile = path.join(dataDir, 'orders.json');
const usersFile = path.join(dataDir, 'users.json');

const resetCodeStore = new Map();

function generateResetCode() {
  return crypto.randomInt(100000, 1000000).toString();
}

function getGmailTransporter() {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });
}

async function sendPasswordResetCode(email, code) {
  const transporter = getGmailTransporter();
  if (!transporter) {
    throw new Error('GMAIL_USER and GMAIL_APP_PASSWORD are not configured.');
  }

  await transporter.sendMail({
    from: `"Winest Collection" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Winest Collection Password Reset Code',
    html: `
      <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6;">
        <h2 style="margin-bottom: 12px;">Password Reset Request</h2>
        <p>Your Winest Collection verification code is:</p>
        <p style="font-size: 28px; font-weight: 700; letter-spacing: 6px; margin: 16px 0; color: #7d0a0a;">${code}</p>
        <p>This code expires in 10 minutes.</p>
      </div>
    `
  });
}

const defaultProducts = [
  { id: 1, name: "i30 Smart Watch", price: 200.00, category: "accessories", image: "images/i30watch.jpeg" },
  { id: 2, name: "Facemask", price: 5.00, category: "skincare", image: "images/facemask.jpeg" },
  { id: 3, name: "Summer Vibes", price: 100.00, category: "bags", image: "images/summervibestotebag.jpeg" },
  { id: 4, name: "4 in 1 Men's Boxers", price: 100.00, category: "fashion", image: "images/boxers.jpeg" },
  { id: 5, name: "Mini Fan", price: 50.00, category: "machine", image: "images/minifan.jpeg" },
  { id: 6, name: "Traveling Bag", price: 100.00, category: "bags", image: "images/travelingbag.jpeg" },
  { id: 7, name: "Ladies Nightware", price: 60.00, category: "fashion", image: "images/ladiesnightwear.jpeg" },
  { id: 8, name: "Kettle", price: 120.00, category: "machine", image: "images/kettle.jpeg" },
  { id: 9, name: "Heating Pad", price: 100.00, category: "machine", image: "images/heatingpad.jpeg" },
  { id: 10, name: "Key Holder", price: 20.00, category: "accessories", image: "images/keyholder.jpeg" },
  { id: 11, name: "Ladies Slippers", price: 40.00, category: "fashion", image: "images/slippers.jpeg" },
  { id: 12, name: "Hair Clip", price: 10.00, category: "fashion", image: "images/hairclip.jpeg" },
  { id: 13, name: "Clamp Fan", price: 100.00, category: "machine", image: "images/fan.jpeg" },
  { id: 14, name: "Sadoer Skincare Set", price: 150.00, category: "skincare", image: "images/skincare.jpeg" },
  { id: 15, name: "Deodorizer", price: 8.00, category: "health", image: "images/bathroom.jpeg" },
  { id: 16, name: "Autumn Sneakers", price: 200.00, category: "fashion", image: "images/s1.jpeg" },
  { id: 17, name: "Tote Bag", price: 60.00, category: "bags", image: "images/totebag.jpeg" },
  { id: 18, name: "Airpod 4th Gen", price: 150.00, category: "accessories", image: "images/airpod.jpeg" },
  { id: 19, name: "Nokia 106", price: 100.00, category: "accessories", image: "images/phone.jpeg" },
  { id: 20, name: "Miss Jean Perfume", price: 100.00, category: "fashion", image: "images/perfume.jpeg" },
  { id: 21, name: "IPhone Charger", price: 80.00, category: "accessories", image: "images/charger.jpeg" },
  { id: 22, name: "Club Croptop", price: 60.00, category: "fashion", image: "images/croptop1.jpeg" },
  { id: 23, name: "UV Umbrella", price: 50.00, category: "fashion", image: "images/uv.jpeg" },
  { id: 24, name: "Men's Sneakers", price: 200.00, category: "fashion", image: "images/s2.jpeg" },
  { id: 25, name: "Summer Croptop", price: 60.00, category: "fashion", image: "images/croptop2.jpeg" },
  { id: 26, name: "Hair Bonnet", price: 40.00, category: "fashion", image: "images/bonnet.jpeg" },
  { id: 27, name: "Sadoer Mouthwash", price: 3.00, category: "health", image: "images/mouthwash.jpeg" },
  { id: 28, name: "Nizoral", price: 200.00, category: "health", image: "images/nizoral.jpeg" },
  { id: 29, name: "Men's Sneakers", price: 200.00, category: "fashion", image: "images/sneakers.jpeg" },
  { id: 30, name: "ARHANORY 3Pcs", price: 120.00, category: "fashion", image: "flashsale/IMG_0782.PNG" },
  { id: 31, name: "TOUPHY Hoodie", price: 90.00, category: "fashion", image: "flashsale/IMG_0783.JPG" },
  { id: 32, name: "Digital Clock", price: 200.00, category: "accessories", image: "flashsale/IMG_0784.JPG" },
  { id: 33, name: "Heating Pad", price: 100.00, category: "machine", image: "flashsale/IMG_0785.JPG" },
  { id: 34, name: "Men's Sneakers", price: 250.00, category: "fashion", image: "flashsale/IMG_0786.JPG" },
  { id: 35, name: "Mother's Day Gift", price: 180.00, category: "fashion", image: "flashsale/IMG_0787.JPG" },
  { id: 36, name: "Power Bank 22.5", price: 450.00, category: "accessories", image: "flashsale/IMG_0788.JPG" },
  { id: 37, name: "Electric Cooking Pot", price: 450.00, category: "machine", image: "dealday/IMG_0789.JPG" },
  { id: 38, name: "1.5hp Hisense Air Conditioner", price: 4980.00, category: "machine", image: "images/ac.jpeg" },
  { id: 39, name: "Electric Spray", price: 649.00, category: "machine", image: "dealday/IMG_0790.PNG" },
  { id: 40, name: "Lattafa Eclaire Spray", price: 120.00, category: "fashion", image: "dealday/IMG_0792.JPG" },
  { id: 41, name: "Stainless Steel Set", price: 80.00, category: "machine", image: "dealday/IMG_0793.JPG" },
  { id: 42, name: "8 in 1 Blender", price: 500.00, category: "machine", image: "dealday/IMG_0794.JPG" },
  { id: 43, name: "55inch Android TV", price: 4600.00, category: "machine", image: "images/android-tv.jpeg" },
  { id: 44, name: "Classic Ladies Bag", price: 70.00, category: "bags", image: "dealday/3fffb334-ce2e-4ae0-acbc-019028b99d50.jpg" },
  { id: 45, name: "Electric Burner", price: 550.00, category: "machine", image: "dealday/IMG_0638.JPG" },
  { id: 46, name: "30pcs Hanging Pack", price: 60.00, category: "fashion", image: "dealday/cee8a5f8-f0d7-48dd-8cff-656e821906f0.jpg" },
  { id: 47, name: "6 Set Cooking Pot", price: 1150.00, category: "machine", image: "dealday/IMG_0952.JPG" },
  { id: 48, name: "Portable WiFi", price: 400.00, category: "accessories", image: "dealday/IMG_0625.JPG" },
  { id: 49, name: "Relaxing Sofa", price: 350.00, category: "fashion", image: "dealday/IMG_0626.JPG" },
  { id: 50, name: "Cooking Pot", price: 450.00, category: "machine", image: "dealday/IMG_0789.JPG" },
  { id: 51, name: "Thermos Cup", price: 60.00, category: "accessories", image: "premium/f1.jpg" },
  { id: 52, name: "Leather Bag", price: 90.00, category: "bags", image: "premium/f2.jpg" },
  { id: 53, name: "Square Soup Pot", price: 450.00, category: "machine", image: "premium/f3.jpg" },
  { id: 54, name: "Clothes Hanger", price: 15.00, category: "fashion", image: "premium/f4.jpg" },
  { id: 55, name: "Polo Roundneck", price: 80.00, category: "fashion", image: "premium/f5.jpg" },
  { id: 56, name: "Ladies Heels", price: 150.00, category: "fashion", image: "premium/f6.jpg" },
  { id: 57, name: "1TB External Drive", price: 500.00, category: "accessories", image: "premium/f7.webp" }
];

async function ensureDataFiles() {
  await fsPromises.mkdir(dataDir, { recursive: true });
  await fsPromises.mkdir(uploadsDir, { recursive: true });

  if (!fs.existsSync(productsFile)) {
    await fsPromises.writeFile(productsFile, JSON.stringify(defaultProducts, null, 2), 'utf8');
  }

  if (!fs.existsSync(ordersFile)) {
    await fsPromises.writeFile(ordersFile, JSON.stringify([], null, 2), 'utf8');
  }

  if (!fs.existsSync(usersFile)) {
    await fsPromises.writeFile(usersFile, JSON.stringify([], null, 2), 'utf8');
  }
}

async function readJson(filePath, defaultValue) {
  try {
    const content = await fsPromises.readFile(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    return defaultValue;
  }
}

async function writeJson(filePath, data) {
  await fsPromises.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const fileExt = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, fileExt);
    const safeName = baseName.replace(/[^a-zA-Z0-9-_]/g, '_');
    cb(null, `${safeName}-${Date.now()}${fileExt}`);
  }
});

const upload = multer({ storage });

app.use(cors({
  origin: allowedOrigins.includes('*') ? true : allowedOrigins,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(uploadsDir));
app.use(express.static(rootDir));

app.get('/api/products', async (req, res) => {
  const mongoProducts = await getCollection('products');
  if (mongoProducts) {
    const products = await mongoProducts.find({}).sort({ createdAt: -1 }).toArray();
    return res.json(products.length ? products : defaultProducts);
  }

  const products = await readJson(productsFile, defaultProducts);
  return res.json(products);
});

app.post('/api/products', upload.single('image'), async (req, res) => {
  const mongoProducts = await getCollection('products');
  const { name, price, category, imagePath } = req.body;

  if (mongoProducts) {
    let image = imagePath || '';

    if (req.file) {
      const fileBuffer = fs.readFileSync(req.file.path);
      const uploadResult = await uploadToCloudinary(fileBuffer, req.file.originalname || 'product-image');
      if (uploadResult && uploadResult.secure_url) {
        image = uploadResult.secure_url;
      } else {
        image = `/uploads/${req.file.filename}`;
      }
    }

    const product = {
      name: name || 'Unnamed product',
      price: parseFloat(price) || 0,
      category: category || 'uncategorized',
      image,
      createdAt: new Date()
    };

    const result = await mongoProducts.insertOne(product);
    return res.status(201).json({ ...product, _id: result.insertedId });
  }

  const products = await readJson(productsFile, defaultProducts);
  const nextId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
  let image = imagePath || '';

  if (req.file) {
    image = `uploads/${req.file.filename}`;
  }

  const product = {
    id: nextId,
    name: name || 'Unnamed product',
    price: parseFloat(price) || 0,
    category: category || 'uncategorized',
    image
  };

  products.push(product);
  await writeJson(productsFile, products);
  return res.status(201).json(product);
});

app.put('/api/products/:id', upload.single('image'), async (req, res) => {
  const productId = Number(req.params.id);
  const products = await readJson(productsFile, defaultProducts);
  const targetIndex = products.findIndex((p) => p.id === productId);

  if (targetIndex === -1) {
    res.status(404).json({ message: 'Product not found' });
    return;
  }

  const { name, price, category, imagePath } = req.body;
  const existing = products[targetIndex];
  let image = existing.image;

  if (req.file) {
    image = `uploads/${req.file.filename}`;
  } else if (imagePath) {
    image = imagePath;
  }

  products[targetIndex] = {
    ...existing,
    name: name || existing.name,
    price: parseFloat(price) || existing.price,
    category: category || existing.category,
    image
  };

  await writeJson(productsFile, products);
  res.json(products[targetIndex]);
});

app.delete('/api/products/:id', async (req, res) => {
  const productId = Number(req.params.id);
  const products = await readJson(productsFile, defaultProducts);
  const filtered = products.filter((p) => p.id !== productId);

  if (filtered.length === products.length) {
    res.status(404).json({ message: 'Product not found' });
    return;
  }

  await writeJson(productsFile, filtered);
  res.json({ message: 'Product deleted' });
});

app.post('/api/password-reset/request', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, message: 'A valid email address is required.' });
  }

  const code = generateResetCode();
  const expiresAt = Date.now() + 10 * 60 * 1000;
  resetCodeStore.set(email, { code, expiresAt });

  try {
    await sendPasswordResetCode(email, code);
    const response = { ok: true, message: 'Verification code sent to your email.' };
    if (process.env.NODE_ENV !== 'production') {
      response.debugCode = code;
    }
    return res.json(response);
  } catch (error) {
    resetCodeStore.delete(email);
    console.error('Failed to send password reset email:', error);
    return res.status(500).json({
      ok: false,
      message: 'Unable to send the reset code. Please configure Gmail SMTP credentials.'
    });
  }
});

app.post('/api/password-reset/verify', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const code = String(req.body?.code || '').trim();
  const newPassword = String(req.body?.newPassword || '');

  if (!email || !code || !newPassword || newPassword.length < 6) {
    return res.status(400).json({ ok: false, message: 'Please provide a valid email, verification code, and new password.' });
  }

  const resetRequest = resetCodeStore.get(email);
  if (!resetRequest || resetRequest.expiresAt < Date.now() || resetRequest.code !== code) {
    return res.status(400).json({ ok: false, message: 'The verification code is invalid or has expired.' });
  }

  resetCodeStore.delete(email);
  return res.json({ ok: true, message: 'Verification code confirmed.' });
});

app.get('/api/auth/users', async (req, res) => {
  const users = await readJson(usersFile, []);
  res.json({ ok: true, users: users.map(({ id, name, email, phone }) => ({ id, name, email, phone })) });
});

app.post('/api/auth/register', async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const phone = String(req.body?.phone || '').trim();
  const password = String(req.body?.password || '');

  if (!name || !email || !phone || !password) {
    return res.status(400).json({ ok: false, message: 'Please complete all fields to create your account.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, message: 'Please enter a valid email address.' });
  }

  const users = await readJson(usersFile, []);
  const exists = users.some((user) => String(user.email || '').toLowerCase() === email);
  if (exists) {
    return res.status(409).json({ ok: false, message: 'This email address is already registered. Please login.' });
  }

  const nextId = users.length ? Math.max(...users.map((user) => Number(user.id || 0))) + 1 : 1;
  const newUser = {
    id: nextId,
    name,
    email,
    phone,
    password,
    createdAt: Date.now()
  };

  users.push(newUser);
  await writeJson(usersFile, users);

  return res.status(201).json({
    ok: true,
    message: 'Registration successful! You can now log in with your credentials.',
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone
    }
  });
});

app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ ok: false, message: 'Email and password are required.' });
  }

  const users = await readJson(usersFile, []);
  const user = users.find((entry) => String(entry.email || '').toLowerCase() === email && String(entry.password || '') === password);

  if (!user) {
    return res.status(401).json({ ok: false, message: 'Access denied! Incorrect email or password.' });
  }

  return res.json({
    ok: true,
    message: 'Login successful.',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone
    }
  });
});

app.get('/api/orders', async (req, res) => {
  const mongoOrders = await getCollection('orders');
  if (mongoOrders) {
    const orders = await mongoOrders.find({}).sort({ createdAt: -1 }).toArray();
    return res.json(orders);
  }

  const orders = await readJson(ordersFile, []);
  return res.json(orders);
});

app.post('/api/orders', async (req, res) => {
  const mongoOrders = await getCollection('orders');
  if (mongoOrders) {
    const newOrder = { ...req.body, createdAt: new Date() };
    const result = await mongoOrders.insertOne(newOrder);
    return res.status(201).json({ ...newOrder, _id: result.insertedId });
  }

  const orders = await readJson(ordersFile, []);
  const newOrder = req.body;
  newOrder.id = orders.length > 0 ? Math.max(...orders.map((o) => o.id || 0)) + 1 : 1;
  newOrder.createdAt = Date.now();
  orders.push(newOrder);
  await writeJson(ordersFile, orders);
  return res.status(201).json(newOrder);
});

app.post('/api/paystack/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return res.status(400).json({ ok: false, message: 'Paystack secret key is not configured.' });
  }

  const signature = req.headers['x-paystack-signature'];
  const hash = crypto.createHmac('sha512', secret).update(req.body).digest('hex');

  if (signature !== hash) {
    return res.status(401).json({ ok: false, message: 'Invalid Paystack signature.' });
  }

  try {
    const payload = JSON.parse(req.body.toString('utf8'));
    if (payload.event === 'charge.success') {
      const mongoOrders = await getCollection('orders');
      if (mongoOrders) {
        await mongoOrders.updateOne(
          { reference: payload.data.reference },
          { $set: { status: 'paid', paidAt: new Date(), payload } },
          { upsert: true }
        );
      }
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Paystack webhook error:', error);
    return res.status(400).json({ ok: false, message: 'Invalid webhook payload.' });
  }
});

ensureDataFiles()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Winest backend running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize backend storage:', error);
    process.exit(1);
  });
