const Cart = require("../models/Cart");
const User = require("../models/User");
const calculateDiscount = require("../utils/campaignEngine");

// ======================================
// Add or Update Item in Cart
// ======================================

const addItemToCart = async (req, res) => {
    try {

        const { userId } = req.params;

        const {
            productId,
            productName,
            price,
            quantity,
            category
        } = req.body;

        // Check if user exists
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Find user's cart
        let cart = await Cart.findOne({ userId });

        // Create cart if it doesn't exist
        if (!cart) {
            cart = new Cart({
                userId,
                items: []
            });
        }

        // Check if item already exists
        const existingItem = cart.items.find(
            item => item.productId === productId
        );

        if (existingItem) {
            existingItem.quantity = quantity;
            existingItem.price = price;
            existingItem.productName = productName;
            existingItem.category = category;
        } else {
            cart.items.push({
                productId,
                productName,
                price,
                quantity,
                category
            });
        }

        // Calculate subtotal
        cart.subtotal = cart.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);

        cart.discount = 0;
        cart.finalTotal = cart.subtotal;
        cart.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
        await cart.save();

        res.status(200).json({
            success: true,
            message: "Item added successfully",
            cart
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ======================================
// Get Cart
// ======================================

const getCart = async (req, res) => {

    try {

        const { userId } = req.params;

        const cart = await Cart.findOne({ userId });

        if (!cart) {

            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });

        }

        res.status(200).json({
            success: true,
            cart
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================================
// Checkout
// ======================================

const checkout = async (req, res) => {

    try {

        const { userId } = req.params;

        const cart = await Cart.findOne({ userId });

        if (!cart) {

            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });

        }

        const result = calculateDiscount(cart);

        cart.discount = result.discount;
        cart.finalTotal = result.finalTotal;

        await cart.save();

        res.status(200).json({
            success: true,
            campaign: result.campaign,
            subtotal: cart.subtotal,
            discount: cart.discount,
            finalTotal: cart.finalTotal,
            items: cart.items
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================================
// Remove Item From Cart
// ======================================

const removeItem = async (req, res) => {

    try {

        const { userId, productId } = req.params;

        const cart = await Cart.findOne({ userId });

        if (!cart) {

            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });

        }

        cart.items = cart.items.filter(
            item => item.productId !== productId
        );

        // Recalculate subtotal
        cart.subtotal = cart.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);

        cart.discount = 0;
        cart.finalTotal = cart.subtotal;

        await cart.save();

        res.status(200).json({
            success: true,
            message: "Item removed successfully",
            cart
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================================
// Export Controllers
// ======================================

module.exports = {
    addItemToCart,
    getCart,
    checkout,
    removeItem
};