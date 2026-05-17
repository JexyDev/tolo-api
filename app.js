const express = require('express');
const { db, checkConnection } = require('./src/config/db'); // pakai ./ karena masuk ke src
const User = require('./src/models/User'); // pakai ./ karena masuk ke src
const authRoutes = require('./src/routes/authRoutes');
const { protect } = require('./src/middleware/authMiddleware');
const Store = require('./src/models/Store');
const Product = require('./src/models/Product');
const Transaction = require('./src/models/Transaction');
const TransactionRoutes = require('./src/routes/transactionRoutes');

const storeRoutes = require('./src/routes/storeRoutes');
const productRoutes = require('./src/routes/productRoutes'); //1. Import rute produk 
const path = require('path');


const app = express();

// Mengaktifkan router API
app.use(express.json()); //Supaya Express bisa baca data format JSON

app.use('/api/auth', authRoutes);
app.get('/api/auth/profile', protect, (req, res) => {
    res.json({
        message: "Selamat datang di profil Rahasia!",
        user_anda: req.user
    });
});
//membuat folder 'uploads' bisa diakses public lewat URL
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/store', storeRoutes);
app.use('/api/product', productRoutes);
app.use('/api/transaction', TransactionRoutes);

// Sinkronisasi database
// { alter: true } akan mengupdate tabel jika ada kolom baru
db.sync({ alter: true })
    .then(() => {
        console.log('Tabel Users berhasil disinkronkan!');
    })
    .catch((err) => {
        console.error('Gagal sinkronisasi tabel:', err);
    });

checkConnection();

const PORT = process.env.PORT || 3008;
app.listen(PORT, () => {
    console.log(`Server TOLO jalan di http://localhost:${PORT}`);
});