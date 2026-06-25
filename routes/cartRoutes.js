const express = require("express");

const router = express.Router();

const {
    addItemToCart,
    getCart,
    checkout,
    removeItem
} = require("../controllers/cartController");

const validateCartItem = require("../middleware/validation");

// Add / Update Item
router.post("/:userId/items", validateCartItem, addItemToCart);

// Get Cart
router.get("/:userId", getCart);

// Checkout
router.get("/:userId/checkout", checkout);

// Remove Item
router.delete("/:userId/items/:productId", removeItem);

module.exports = router;