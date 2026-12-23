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

        if (Number(password) !== Number(user.password)) {
            return res.status(401).json({
                message: "Incorrect password"
            });
        }

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Server error: " + error.message
        });
    }
});

router.put("/update-username/:id", async (req, res) => {
    try {
        const { username } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { username: username.trim() },
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Username updated successfully",
            user: {
                id: updatedUser._id,
                username: updatedUser.username
            }
        });

    } catch (error) {
        console.log("Update username error:", error);

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;