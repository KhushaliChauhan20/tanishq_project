
const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        products: [
            {
                productId: {
                    type: String,
                    required: true
                },

                name: {
                    type: String,
                    required: true
                },

                price: {
                    type: Number,
                    required: true
                },

                image: {
                    type: String,
                    required: true
                },

                category: {
                    type: String,
                    default: "Jewellery"
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Wishlist", wishlistSchema);
