const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const { q, category } = req.query;
    let filter = {};
    if (q) filter.title = { $regex: q, $options: 'i' };
    if (category) filter.category = category;

    const products = await Product.find(filter).populate('owner', 'username email');
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('owner', 'username email');
    if (!product) return res.status(404).json({ msg: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { title, description, category, price } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const product = await Product.create({
      owner: req.user.id,
      title,
      description,
      category,
      price,
      images: image ? [image] : []
    });

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    let product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Product not found' });
    if (product.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Unauthorized' });

    const updateData = req.body;
    if (req.file) updateData.images = [`/uploads/${req.file.filename}`];

    product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Product not found' });
    if (product.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Unauthorized' });

    await product.remove();
    res.json({ msg: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
