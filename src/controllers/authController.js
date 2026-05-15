const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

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

// Fungsi untuk login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Cari user berdasarkan email
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(404).json({ message: "User tidak ditemukan!" });
        }

        // 2. Verifikasi apakah password benar
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Password Salah' });
        }

        // 3. Buat token JWT
        const token = jwt.sign(
            { id: user.id, role: user.role }, // data yang mau disimpan di token
            process.env.JWT_SECRET || 'secretkey', // Kunci Rahasia
            { expiresIn: '1d' } // masa berlaku
        );

        res.status(200).json({
            message: 'Login berhasil!',
            token: token,
            user: { id: user.id, nama: user.nama_lengkap, role: user.role }
        });

    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
    }
};

module.exports = { register, login };