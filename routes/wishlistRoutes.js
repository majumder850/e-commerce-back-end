const express = require('express');
const router = express.Router();
const { getWishlist, addToWishlist, removeFromWishlist } = require('../controllers/wishlistCtrl');
const { requireAuth, requireSelf } = require('../middleware/auth');

router.use(requireAuth);
router.get('/:userId', requireSelf, getWishlist);
router.post('/', requireSelf, addToWishlist);
router.delete('/:userId/:productId', requireSelf, removeFromWishlist);

module.exports = router;
