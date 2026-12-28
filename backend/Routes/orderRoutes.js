const express = require("express");
const router = express.Router();

const Order = require("../models/Orders");
const Cart = require("../models/Cart");

router.post("/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const {
            name,
            phone,
            email,
            pincode,
            city,
            state,
            fullAddress,
            paymentMethod
        } = req.body;

        if (
            !name || !phone || !email ||
            !pincode || !city || !state ||
            !fullAddress || !paymentMethod
        ) {
            return res.status(400).json({
                message: "Please fill all required details."
            });
        }

        const cart = await Cart.findOne({ userId });

        if (!cart || !cart.items.length) {
            return res.status(400).json({
                message: "Your cart is empty."
            });
        }

        const totalAmount = cart.items.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );

        const order = await Order.create({
            userId,

            customer: {
                name,
                phone,
                email
            },

            address: {
                pincode,
                city,
                state,
                fullAddress
            },

            items: cart.items,

            totalAmount,

            paymentMethod
        });

        cart.items = [];
        await cart.save();

        res.status(201).json({
            message: "Order placed successfully!",
            order
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to place order."
        });
    }
});
// Get all orders of a user
router.get("/:userId", async (req, res) => {
    try {
        const { userId } = req.params;

        const orders = await Order.find({ userId }).sort({
            createdAt: -1
        });

        res.status(200).json({
            orders
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to fetch orders."
        });
    }
});

// CANCEL ORDER
router.patch("/:userId/:orderId/cancel", async (req, res) => {
    try {
        const { userId, orderId } = req.params;

        const order = await Order.findOne({
            _id: orderId,
            userId: userId
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (["Cancelled", "Shipped", "Delivered"].includes(order.orderStatus)) {
            return res.status(400).json({
                message: "This order cannot be cancelled"
            });
        }

        order.orderStatus = "Cancelled";

        await order.save();

        res.status(200).json({
            message: "Order cancelled successfully",
            order
        });

    } catch (error) {
        console.log("Cancel order error:", error);

        res.status(500).json({
            message: "Unable to cancel order"
        });
    }
});

module.exports = router;