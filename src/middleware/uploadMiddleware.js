const multer = require('multer');
const path = require('path');

// 1. Atur tempat simpan dan nama file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Simpan ke folder uploads
    },
    filename: (req, file, cb) => {
        // Nama file: TANGGAL-NAMAASLI.jpg (agar tidak bentrok)
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// 2. filter file (Hanya boleh gambar)
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image')) {
        cb(null, true); // Lanjut
    } else {
        cb(new Error('Hanya boleh upload gambar!'), false) // Tolak
    }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;