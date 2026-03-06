const mongoose = require("mongoose");

// Review Schema
const reviewSchema = new mongoose.Schema({
  user: String,
  rating: Number,
  comment: String
});

// Variant Schema
const variantSchema = new mongoose.Schema({
  size: String,
  color: String,
  stock: Number
});

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  variants: [variantSchema],
  reviews: [reviewSchema]
});

// Index
productSchema.index({ name: 1, category: 1 });

module.exports = mongoose.model("Product", productSchema);