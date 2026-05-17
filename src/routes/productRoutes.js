const express = require('express');
const router = express.Router();
const { createProduct,getMyProducts,updateProduct,deleteProduct } = require('../controllers/productController');
const { protect} = require('../middleware/authMiddleware');

//  AlamatL POST http://localhost:3000/api/product/add
// Hanya user yang punya token (protect) yang bisa tambah produk
router.post('/add',protect, createProduct);
router.get('/my-products',protect, getMyProducts);
router.put('/update/:id',protect,updateProduct); // Pake :id untuk target produknya 
router.delete('/delete/:id',protect, deleteProduct)

module.exports = router;