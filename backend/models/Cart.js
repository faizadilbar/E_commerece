const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true
  },
  products: [
    {
      productId: String,
      title: String,
      price: Number,
      image: String,
      size: String,
      quantity: Number,
      totalPrice: Number
    }
  ],
  shippingPrice: {
    type: Number,
    default: 200
  },
  paymentMethod: {
    type: String,
    default: "COD"
  }
}, { timestamps: true });

module.exports = mongoose.model("Cart", cartSchema);
