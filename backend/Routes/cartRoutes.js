
const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");
const User = require("../models/users");

// GET USER CART
router.get("/:userId", async (req, res) => {
    try {
        const cart = await Cart.findOne({
            userId: req.params.userId
        });

        res.json(cart || { items: [] });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ADD PRODUCT TO CART
router.post("/:userId", async (req, res) => {
    try {
        const { product, quantity } = req.body;
        const userId = req.params.userId;

        // Check whether user exists
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Find existing cart
        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({
                userId,
                items: []
            });
        }

        // Check whether product already exists
        const existingProduct = cart.items.find(
            item => item.productId === product.productId
        );

        if (existingProduct) {

            existingProduct.quantity += Number(quantity) || 1;

        } else {

            cart.items.push({
                productId: product.productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: Number(quantity) || 1
            });

        }

        await cart.save();

        res.json({
            message: "Product added to cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update product quantity
router.put("/:userId/:productId", async (req, res) => {
    try {
        const { userId, productId } = req.params;
        const { quantity } = req.body;

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1"
            });
        }

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            (item) => item.productId === productId
        );

        if (!item) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        item.quantity = quantity;

        await cart.save();

        res.json({
            message: "Quantity updated successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// REMOVE PRODUCT FROM CART
router.delete("/:userId/:productId", async (req, res) => {
    try {
        const cart = await Cart.findOne({
            userId: req.params.userId
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            item => item.productId !== req.params.productId
        );

        await cart.save();

        res.json({
            message: "Product removed",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
