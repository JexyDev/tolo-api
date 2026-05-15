const express = require('express');
const { db, checkConnection } = require('./src/config/db'); // pakai ./ karena masuk ke src
const User = require('./src/models/User'); // pakai ./ karena masuk ke src
const app = express();
const authRoutes = require('./src/routes/authRoutes');

// Mengaktifkan router API
app.use(express.json()); //Supaya Express bisa baca data format JSON
app.use('/api/auth',authRoutes);
// Sinkronisasi database
// { force: false } artinya : jangan hapus tabel yang sudah ada 
db.sync({force:false})
    .then(() => {
        console.log('Tabel Users berhasil disinkronkan!');
    })
    .catch((err) => {
        console.error('Gagal sinkronisasi tabel:',err);
    });

checkConnection();

const PORT = process.env.PORT || 3008;
app.listen(PORT, () => {
    console.log(`Server TOLO jalan di http://localhost:${PORT}`);
});