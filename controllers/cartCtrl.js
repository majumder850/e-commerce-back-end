const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    return res.status(200).json({
      data: { cart: cart || { user: req.user.id, items: [] } }
    });
  } catch (error) {
    console.error('Get cart error:', error.message);
    return res.status(500).json({ message: 'Unable to fetch cart' });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return res.status(400).json({ message: 'A product and quantity between 1 and 99 are required' });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [{ product: productId, quantity }] });
    } else {
      const item = cart.items.find(entry => entry.product.toString() === productId);
      if (item) {
        if (item.quantity + quantity > 99) {
          return res.status(400).json({ message: 'Maximum quantity per product is 99' });
        }
        item.quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity });
      }
      await cart.save();
    }

    await cart.populate('items.product');
    return res.status(200).json({ data: { cart }, message: 'Item added to cart' });
  } catch (error) {
    console.error('Add to cart error:', error.message);
    return res.status(500).json({ message: 'Unable to update cart' });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(item => item.product.toString() !== req.params.productId);
    await cart.save();
    await cart.populate('items.product');
    return res.status(200).json({ data: { cart }, message: 'Item removed from cart' });
  } catch (error) {
    console.error('Remove from cart error:', error.message);
    return res.status(500).json({ message: 'Unable to remove item from cart' });
  }
};

const updateCartItemQuantity = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return res.status(400).json({ message: 'A product and quantity between 1 and 99 are required' });
    }

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const item = cart.items.find(entry => entry.product.toString() === productId);
    if (!item) return res.status(404).json({ message: 'Item not found in cart' });

    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.product');
    return res.status(200).json({ data: { cart }, message: 'Cart updated' });
  } catch (error) {
    console.error('Update cart error:', error.message);
    return res.status(500).json({ message: 'Unable to update cart' });
  }
};

module.exports = { getCart, addToCart, removeFromCart, updateCartItemQuantity };
