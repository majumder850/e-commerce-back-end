const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Address = require('../models/Address');

const createOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod = 'Cash on Delivery' } = req.body;
    if (!shippingAddress) return res.status(400).json({ message: 'Shipping address is required' });
    if (paymentMethod !== 'Cash on Delivery') {
      return res.status(400).json({ message: 'Only Cash on Delivery is currently supported' });
    }

    const address = await Address.findOne({ _id: shippingAddress, user: req.user.id });
    if (!address) return res.status(404).json({ message: 'Shipping address not found' });

    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    const orderItems = cart.items.map(item => {
      if (!item.product) throw new Error('A product in your cart is no longer available');
      return {
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price
      };
    });
    const totalAmount = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const order = await Order.create({
      user: req.user.id,
      orderItems,
      shippingAddress: address._id,
      paymentMethod,
      totalAmount
    });

    cart.items = [];
    await cart.save();

    return res.status(201).json({ data: { order }, message: 'Order placed successfully' });
  } catch (error) {
    console.error('Create order error:', error.message);
    return res.status(500).json({ message: 'Unable to create order' });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('orderItems.product')
      .populate('shippingAddress')
      .sort({ createdAt: -1 });
    return res.status(200).json({ data: { orders } });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to fetch orders' });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.orderId, user: req.user.id })
      .populate('orderItems.product')
      .populate('shippingAddress');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    return res.status(200).json({ data: { order } });
  } catch (error) {
    return res.status(400).json({ message: 'Unable to fetch order' });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const allowedOrderStatuses = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];
    const allowedPaymentStatuses = ['Pending', 'Completed', 'Failed'];
    const { orderStatus, paymentStatus } = req.body;
    if (!orderStatus && !paymentStatus) {
      return res.status(400).json({ message: 'An order or payment status is required' });
    }
    if (orderStatus && !allowedOrderStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }
    if (paymentStatus && !allowedPaymentStatuses.includes(paymentStatus)) {
      return res.status(400).json({ message: 'Invalid payment status' });
    }

    const order = await Order.findById(req.params.orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    await order.save();
    return res.status(200).json({ data: { order }, message: 'Order status updated' });
  } catch (error) {
    return res.status(400).json({ message: 'Unable to update order status' });
  }
};

module.exports = { createOrder, getUserOrders, getOrderById, updateOrderStatus };
