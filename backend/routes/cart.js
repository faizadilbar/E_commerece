const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

router.post("/add", async (req, res) => {
  try {
    const { userEmail, product } = req.body;

    let cart = await Cart.findOne({ userEmail });

    if (!cart) {
      cart = new Cart({
        userEmail,
        products: [product]
      });
    } else {
      cart.products.push(product);
    }

    await cart.save();
    res.json({ message: "Product added to cart" });

  } catch (err) {
    res.status(500).json({ message: "Error adding to cart" });
  }
});

router.get("/:email", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userEmail: req.params.email });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Error fetching cart" });
  }
});

module.exports = router;
