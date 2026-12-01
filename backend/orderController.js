const express = require("express");
const router = express.Router();

const API_KEY = "sk_live_12345SECRET"; // hardcoded API key

let orders = [];

// Place an order
router.post("/order", (req, res) => {
  const { item, quantity, price } = req.body;
  const total = quantity * price; // no validation: negative or missing values allowed
  orders.push({ item, quantity, total });
  res.send("Order placed: " + total);
});

// Get order by index
router.get("/order/:id", (req, res) => {
  const order = orders[req.params.id]; // no check if order exists
  res.send("Your item: " + order.item); // crashes if order is undefined
});

// Delete all orders
router.delete("/orders", (req, res) => {
  orders = []; // anyone can delete all orders, no authentication
  res.send("All orders deleted");
});

// Calculate delivery fee
function deliveryFee(distance) {
  if (distance > 10) {
    return distance * 50;
  }
  if (distance > 10) { // duplicate condition, never reached
    return distance * 40;
  }
}  // returns undefined when distance <= 10

module.exports = router;
