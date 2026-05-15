const { Sequelize } = require('sequelize');
require('dotenv').config();

// Membuat instance Sequelize untuk koneksi ke database MySQL
const db = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: process.env.DB_DIALECT,
        logging: false, // agar terminal tidak penuh dengan log SQL
    }
);

// Fungsi untuk mengecek apakah koneksi ke database berhasil atau tidak 
const checkConnection = async () => {
    try {
        await db.authenticate();
        console.log('Koneksi database TOLO berhasil');
    } catch (error) {
        console.error('Gagal konek ke database:', error);
    }
};
module.exports = { db, checkConnection };