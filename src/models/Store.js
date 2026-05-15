const { DataTypes } = require('sequelize');
const { db} = require('../config/db'); //pakai titik dua ('../) untuk keluar folder models
const User = require('./User'); // import User untuk relasi 

// mendefinisikan struktur tabel Store 
const Store = db.define('Store', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement:true,
    },
    nama_toko : {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    alamat: {
        type: DataTypes.TEXT,
        allowNull:false,
    },
    foto : {
        type: DataTypes.STRING,
        allowNull: true,
    },
    UserId : { // ini adlaah foreign Key ( Kunci Tamu)
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id' // Merujuk ke kolom primary key di tabel User
        }
    }
}, {
    timestamps:true // Otomatis membuat kolom createdAt & updatedAt
});

// Penjelasan Relasi: Satu User memiliki Satu Toko
User.hasOne(Store, {foreignKey: 'UserId'});
Store.belongsTo(User, { foreignKey: 'UserId'});

module.exports = Store;