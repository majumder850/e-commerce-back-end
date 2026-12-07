const express = require('express');
const router = express.Router();
const {
  getCart,
  addToCart,
  removeFromCart,
  updateCartItemQuantity
} = require('../controllers/cartCtrl');
const { requireAuth, requireSelf } = require('../middleware/auth');

router.use(requireAuth);
router.get('/:userId', requireSelf, getCart);
router.post('/', requireSelf, addToCart);
router.put('/', requireSelf, updateCartItemQuantity);
router.delete('/:userId/:productId', requireSelf, removeFromCart);

module.exports = router;
