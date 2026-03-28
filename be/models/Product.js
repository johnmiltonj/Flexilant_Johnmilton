const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  price: Number,
  discount: Number,
  stock: Number,
  brand: String,
  sku: String,
  availability: String,
  rating: Number
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);