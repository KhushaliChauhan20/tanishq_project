require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Jewelry Backend is Running!");
});

app.use("/api/users", require("./Routes/UserRoutes"));
app.use("/api/cart", require("./Routes/cartRoutes"));
app.use("/api/wishlist",require("./Routes/WishlistRouter"));
app.use("/api/orders", require("./Routes/orderRoutes"));

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });