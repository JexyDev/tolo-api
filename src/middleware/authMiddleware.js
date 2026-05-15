const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    // 1. Ambil token dari header "Authorization"
    const authHeader = req.headers.authorization;

    // Format token biasanya: "Bearer <tokennya>"
    // Perbaikan: gunakan startsWith (W besar) dan pastikan authHeader ada
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Akses ditolak, token tidak ada!' });
    }

    // Ambil string token setelah kata "Bearer "
    const token = authHeader.split(' ')[1];

    try {
        // 2. Verifikasi token pakai kunci rahasia 
        // Pastikan JWT_SECRET di .env sama dengan yang dipakai saat login
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');

        // 3. Simpan data user dari token ke dalam request (req.user)
        req.user = decoded;

        // 4. Lanjut ke fungsi berikutnya (Next!)
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token tidak valid atau sudah expired!' });    
    }
};

module.exports = { protect };