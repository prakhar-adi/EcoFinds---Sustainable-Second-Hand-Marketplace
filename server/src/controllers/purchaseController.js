const Purchase = require('../models/Purchase');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.checkout = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ msg: 'Cart empty' });

    const items = cart.items.map(i => ({
      product: i.product._id,
      price: i.product.price,
      quantity: i.quantity
    }));
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const purchase = await Purchase.create({
      buyer: req.user.id,
      items,
      total
    });

    cart.items = [];
    await cart.save();

    res.json(purchase);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getPurchases = async (req, res) => {
  try {
    const purchases = await Purchase.find({ buyer: req.user.id }).populate('items.product');
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
