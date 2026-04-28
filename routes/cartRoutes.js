const express = require("express");
const Cart = require("../models/Cart");

const router = express.Router();

router.post("/add", async (req, res) => {
    try {
        const { userEmail, productId, name, price, quantity } = req.body;

        let cart = await Cart.findOne({ userEmail });

        if (!cart) {
            cart = await Cart.create({
                userEmail,
                items: [{ productId, name, price, quantity }]
            });
        } else {
            cart.items.push({ productId, name, price, quantity });
            await cart.save();
        }

        res.json(cart);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/:userEmail", async (req, res) => {
    try {
        const cart = await Cart.findOne({
            userEmail: req.params.userEmail
        });

        res.json(cart);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete("/:userEmail/:productId", async (req, res) => {
    try {
        const cart = await Cart.findOne({
            userEmail: req.params.userEmail
        });

        cart.items = cart.items.filter(
            item => item.productId !== req.params.productId
        );

        await cart.save();

        res.json(cart);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;