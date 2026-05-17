const Product = require('../models/Product');
const Store = require('../models/Store');

//  Fungsi untuk menambahkan produk baru ke toko 
const createProduct = async (req,res) => {
    try {
        const { nama_produk, harga, stok } = req.body;
        const userId = req.user.id; // Diambil otomatis dari token login 

        // 1. Cari dulu toko milik user yang sedang login 
        const store = await Store.findOne({where: {UserId: userId} });

        //  jika usee ternyata belum bikin toko, tolak!
        if (!store) {
            return res.status(404).json({message: 'Kamu belum mendaftarkan toko! Silahkan daftarkan toko terlebih dahulu!'})
        }

        // 2. Sekarang bisa tambahkan produk
        const newProduct = await Product.create({
            nama_produk,
            harga,
            stok,
            StoreId: store.id // Hubungkan ke toko yang barusan ditemukan
        });

        res.status(201).json({ message: 'Produk berhasil ditambahkan ke tokomu!', data: newProduct});
        
    } catch (error) {
        res.status(500).json({message: 'Terjadi kesalahan server', error: error.message});
    }
};

const getMyProducts = async (req,res) => {
    try {
        const userId = req.user.id;

        // 1. Cari toko milik user ini dul 
        const store = await Store.findOne({ where: {UserId: userId}  });
        if (!store) {
            return res.status(404).json({message: ' Toko tidak ditemukan!'});
        }

        // Ambil semua produk yang StoreId nya cocok dengan ID toko ini 
        const products = await Product.findAll({ where: {StoreId: store.id} });

        res.status(200).json({ message: ' Berhasil mengambil data produk', data: products});
    } catch (error) {
        res.status(500).json({message: 'Gagal mengambil produk', error: error.message});
    }
};

//  2 UPDATE : Mengubah data produk berdasarkan ID Produk 
const updateProduct = async (req,res) => {
    try {
        const { id } = req.params; // Ambil ID produk dari URL (misal: /api/product/update/1)
        const { nama_produk,harga,stok} = req.body;

        const product = await Product.findByPk(id);
        if(!product) {
            return res.status(404).json({message: 'Produk tidak ditemukan '});
        }

        // Eksekusi update data ke database
        await product.update({nama_produk,harga,stok});

        res.status(200).json({message: 'Produk berhasil diperbarui!', data: product});
    } catch (error) {
        res.status(500).json({message: ' Gagal memperbarui produk', error: error.message});
    }
};

// 3. DELETE: Menghapus produk berdasarkan ID Produk 
const deleteProduct = async (req,res) => {
    try {
        const {id} = req.params;
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({message: 'Produk berhasil dihapus darii toko!'})
        }    
        // Eksekusi hapus dari database
        await product.destroy();
        res.status(200).json({message: 'Produk berhasil dihapus!'});
    } catch (error) {
        res.status(500).json ({message: ' Gagal menghapus produk', error: error.message});
    }
}
// JANGAN LUPA: update export dibagian paling bawah file!
module.exports = { createProduct, getMyProducts, updateProduct, deleteProduct};