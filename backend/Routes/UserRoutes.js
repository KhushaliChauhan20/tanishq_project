const express = require("express");
const router = express.Router();
const User = require("../models/users");

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        console.log("Entered username:", username);

        const user = await User.findOne({
            username: username.trim()
        });

        console.log("User found:", Boolean(user));

        if (!user) {
            return res.status(401).json({
                message: "Username not found"
            });
        }

        console.log("Stored password type:", typeof user.password);

        if (Number(password) !== Number(user.password)) {
            return res.status(401).json({
                message: "Incorrect password"
            });
        }

        res.json({
            message: "Login successful",
            

            user: {
                id: user._id,
                username: user.username
            }
        });

    }
    catch (error) {
        console.error("Login error:", error);
        setMessage("Unable to connect to server: " + error.message);
        setMessageType("error");
    }
});

module.exports = router;