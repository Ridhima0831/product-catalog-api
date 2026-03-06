const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const Product = require("./product");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

// MongoDB Connection
mongoose.connect("mongodb+srv://Ridhima:Ridhima08@cluster0.cfjwkre.mongodb.net/ecommerceDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));

// Home Page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Add Product
app.post("/addProduct", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.send("Product Added");
  } catch (err) {
    res.status(500).send(err);
  }
});

// Get All Products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Aggregation Example
app.get("/averageRating", async (req, res) => {
  const result = await Product.aggregate([
    { $unwind: "$reviews" },
    {
      $group: {
        _id: "$name",
        avgRating: { $avg: "$reviews.rating" }
      }
    }
  ]);

  res.json(result);
});

// Update Stock
app.put("/updateStock/:id", async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { $set: { "variants.0.stock": req.body.stock } },
    { new: true }
  );

  res.json(product);
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});