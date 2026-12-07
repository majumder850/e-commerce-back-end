const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 160 },
  price: { type: Number, required: true, min: 0 },
  description: { type: String, required: true, trim: true, maxlength: 5000 },
  image: { type: String, required: true, trim: true },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' }
}, { timestamps: true });

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);
