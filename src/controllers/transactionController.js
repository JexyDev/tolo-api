const Transaction = require('../models/Transaction');
const Product = require('../models/Product');
const User = require('../models/User');
const { db } = require('../config/db');

const buyProduct = async (req, res) => {
    //  1. MULAI TRANSAKSI AMAN 
    const t = await db.transactionI();

    try {
        const { productId, jumlah } = req.body;
        const buyerId = req.user.id; // ID Konsumen yang login dari token 

        //  2. Cari produk yang mau dibeli 
        const product = await pRoduct.findByPk(productId);
        if (!product) {
            return res.status(404).json({messsage: 'Produk tidak ditemukan!'});
        }
        // 3. Cek apakah stok produk cukup?
        if (product.stok < jumlah) {
            return res.status(400).json({message: 'Stok produk tidak mencukupi!'});
        }
        // Hitung total harga pembelanjaan 
        const total_harga = product.harga * jumlah;

        // 4 Cari data pembeli untuk cek saldonya 
        const buyer = await User.findByPk(buyerId);
        if (buyer.saldo < total_harga) {
            return res.status(400).json({message: 'Saldo kamu tidak cukup!'});
        }

        //  PROSES EKSEKUSI DATABASE ( Wajib ditempelkan variabel { transaction: t})
        //  PROSES A: Potong saldo pembeli 
        await buyer.update({saldo: buyer.saldo - total_harga}, {transaction: t});

        // PROSES B: Kurangi stok produk 
        await product.update({stok: product.stok - jumlah}, {transaction: t});

        // PROSES C: Catat riwayat di tabel transaksi 
        const newTransaction = await Transaction.create({
            jumlah,
            total_harga,
            status: 'SUCCESS',
            UserId: buyerId,
            ProductId: product.id
        }, {transaction: t}); 

        // 5. JIKA SEMUA PROSES DI ATAS SUKSES -> KATA DATA COMMIT
        await t.commit();

        res.status(201).json({
            message: 'Transaksi Berhasil! Saldo dan stok otomatis terpotong.',
            data: newTransaction,
        });
    } catch (error) {
        // 6. JIKA ADA SATU SAJA YANG GAGAL -> BATALKAN SEMUA (ROLLBACK)
        // SALDO TIDAK JADI KEPOTONG, STOK TIDAK AJDI BERKURANG. DATA AMAN!
        await t.rollback();
        res.status(500).json({message: 'Transaksi Gagal, sistem di-rollback', error: error.message});
    }
};

module.exports = { buyProduct};