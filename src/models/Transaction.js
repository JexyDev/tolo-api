const { DataTypes } = require('sequelize');
const { db } = require('../config/db');
const User = require('./User');
const Product = require('./Product');

const Transaction = db.define('Transaction', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    }, 
    jumlah: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
    }, 
    total_harga: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'PENDING', // PENDING, SUCCESS, FAILED
    }
}, {
    timestamps: true,
});

//  Relasi ke 3 (Many to Many) : User bisa beli banyak produk, Produk bisa dibeli banyak user
User.hasMany(Transaction);
Transaction.belongsTo(User);

Product.hasMany(Transaction);
Transaction.belongsTo(Product);

module.exports = Transaction;
