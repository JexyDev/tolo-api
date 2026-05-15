const Store = require('../models/Store');

const createStore = async (req, res) => {
    try {
        const { nama_toko, alamat } = req.body;

        // req.user didapat dari middleware auth
        const userId = req.user.id;

        // Cek apakah file foto ada?
        if (!req.file) {
            return res.status(400).json({ message: 'Mohon upload foto toko!' });
        }
        
        // Ambil nama file yang baru saja disimpan oleh Multer
        const foto = req.file.filename;

        // simpan ke database
        const newStore = await Store.create({
            nama_toko,
            alamat,
            foto,
            UserId: userId,
        });

        res.status(201).json({ message: 'Toko berhasil dibuat!', data: newStore });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
    }
};

module.exports = { createStore };