const express  = require('express');
const router = express.Router();
const { register} = require('../controllers/authController');

// Alamat POST http://localhost:3000/api/auth/register
router.post('/register',register);

module.exports = router;