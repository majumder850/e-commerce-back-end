const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus
} = require('../controllers/orderCtrl');
const { requireAuth, requireAdmin, requireSelf } = require('../middleware/auth');

router.use(requireAuth);
router.post('/', createOrder);
router.get('/user/:userId', requireSelf, getUserOrders);
router.get('/:orderId', getOrderById);
router.put('/:orderId/status', requireAdmin, updateOrderStatus);

module.exports = router;
