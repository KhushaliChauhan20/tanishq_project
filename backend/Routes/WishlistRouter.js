
const express = require("express");
const router = express.Router();

const Wishlist = require("../models/Wishlist");

// GET USER WISHLIST
router.get("/:userId", async (req, res) => {
    try {
        const { userId } = req.params;

        const wishlist = await Wishlist.findOne({ userId });

        if (!wishlist) {
            return res.status(200).json({
                wishlist: { products: [] }
            });
        }

        res.status(200).json({ wishlist });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch wishlist",
            error: error.message
        });
    }
});


// ADD PRODUCT TO WISHLIST
router.post("/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const { product } = req.body;

        if (!product || !product.productId) {
            return res.status(400).json({
                message: "Product details are required"
            });
        }

        let wishlist = await Wishlist.findOne({ userId });

        if (!wishlist) {
            wishlist = new Wishlist({
                userId,
                products: []
            });
        }

        const exists = wishlist.products.some(
            (item) => item.productId === product.productId
        );

        if (exists) {
            return res.status(400).json({
                message: "Product already exists in wishlist"
            });
        }

        wishlist.products.push({
            productId: product.productId,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category || "Jewellery"
        });

        await wishlist.save();

        res.status(201).json({
            message: "Product added to wishlist successfully",
            wishlist
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add product",
            error: error.message
        });
    }
});


// REMOVE PRODUCT FROM WISHLIST
router.delete("/:userId/:productId", async (req, res) => {
    try {
        const { userId, productId } = req.params;

        const wishlist = await Wishlist.findOne({ userId });

        if (!wishlist) {
            return res.status(404).json({
                message: "Wishlist not found"
            });
        }

        wishlist.products = wishlist.products.filter(
            (item) => item.productId !== productId
        );

        await wishlist.save();

        res.status(200).json({
            message: "Product removed from wishlist",
            wishlist
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to remove product",
            error: error.message
        });
    }
});

module.exports = router;
