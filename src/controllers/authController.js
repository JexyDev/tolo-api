const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Fungsi untuk pendaftaran user baru 
const register = async (req, res) => {
    try {
        const { nama_lengkap, email, password, role } = req.body;

        // 1. Cek apakah email sudah terdaftar 
        const userExists = await User.findOne({ where: { email } });
        if (userExists) {
            return res.status(400).json({ message: 'Email sudah terdaftar!' });
        }
        // 2. Acak password (Hashing)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Simpan ke database
        const newUser = await User.create({
            nama_lengkap,
            email,
            password: hashedPassword, // password yang sudah diacak ,
            role
        });

            res.status(201).json({
                message: 'Registrasi berhasil',
                user: { id: newUser.id, name: newUser.nama_lengkap }
            });

    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
    }
};

module.exports = { register };