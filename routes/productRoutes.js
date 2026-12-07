const express = require('express');
const router = express.Router();
const { getAllProducts, getProductById, createProduct } = require('../controllers/productCtrl');
const { requireAuth, requireAdmin } = require('../middleware/auth');

router.get('/', getAllProducts);
router.get('/:productId', getProductById);
router.post('/', requireAuth, requireAdmin, createProduct);

module.exports = router;
