const express = require('express');
const router = express.Router();
const { createStore } = require('../controllers/storeController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Alur: Cek Token -> Terima File -> Jalankan Fungsi Create
router.post('/register-store', protect, upload.single('foto'), createStore);

module.exports = router;