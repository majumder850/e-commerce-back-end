const express = require('express');
const router = express.Router();
const { getAllCategories, getCategoryById, createCategory } = require('../controllers/categoryCtrl');
const { requireAuth, requireAdmin } = require('../middleware/auth');

router.get('/', getAllCategories);
router.get('/:categoryId', getCategoryById);
router.post('/', requireAuth, requireAdmin, createCategory);

module.exports = router;
