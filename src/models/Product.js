const {DataTypes} = require('sequelize');
const { db } = require('../config/db');
const Store = require('./Store'); // Import Store untuk membuat relasi 

const Product = db.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nama_produk: {
        type:DataTypes.STRING,
        allowNull:false,
    },
    harga: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    stok: {
        type:DataTypes.INTEGER,
        defaultValue: 0,
    },
    StoreId: {  // Foreign Key untuk tahu produk ini punya toko yang mana 
        type: DataTypes.INTEGER,
        references: {
            model: Store,
            key: 'id', // Merujuk ke kolom primary key di tabel Store
        }
    }
});

// Penjelasan Relasi: Satu Toko memiliki banyak Produk
Store.hasMany(Product, { foreignKey: 'StoreId' });
Product.belongsTo(Store, { foreignKey: 'StoreId' });

module.exports = Product;