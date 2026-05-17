const express = require('express');
const router = express.Router();
const { buyProduct} = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

// POST {{url}} /api/transaction/buy
router.post('/buy', protect, buyProduct);

module.exports = router;
