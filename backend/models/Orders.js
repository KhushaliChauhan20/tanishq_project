const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },

    customer: {
        name: String,
        phone: String,
        email: String
    },

    address: {
        pincode: String,
        city: String,
        state: String,
        fullAddress: String
    },

    items: [
        {
            productId: String,
            name: String,
            image: String,
            price: Number,
            quantity: Number
        }
    ],

    totalAmount: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        enum: ["COD", "UPI", "CARD"],
        required: true
    },

    paymentStatus: {
        type: String,
        default: "Pending"
    },

    orderStatus: {
        type: String,
        default: "Placed"
    }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);