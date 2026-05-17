const { DataTypes } = require('sequelize');
const { db} = require('../config/db'); //pakai titik dua ('../) untuk keluar folder models

// mendefinisikan struktur tabel Users 
const User = db.define('User', {
    id: {
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    nama_lengkap: {
        type: DataTypes.STRING,
        allowNull:false, //wajib di isi
    },
    email: {
        type: DataTypes.STRING,
        allowNull:false,
        unique:true, //tidak boleh ada email yang sama (unik)
        validate: {
            isEmail:true // Validasi format email
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull:false, 
    },
    role: {
        type: DataTypes.ENUM('konsumen','merchant','admin'),
        defaultValue:'konsumen', //Defaultnya sebagai pembeli/pencari toko
    }, 
    saldo: {
        type: DataTypes.INTEGER,
        defaultValue: 100000, // Tes Saldo awal Rp.100.000 gratis wkwkwkwk admin berarti unlimited duit yak
    }
}, {
    timestamps:true // Otomatis membuat kolom createdAt & updatedAt
});

module.exports = User;