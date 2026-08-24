const accountModel = require("../models/account.model");

async function createAccountController(req, res) {
    try {
        if (!req.user || !req.user._id) {
            return res.status(401).json({
                message: "Unauthorized: User context missing"
            });
        }

        const account = await accountModel.create({
            user: req.user._id
        });

        return res.status(201).json({
            message: "Account created successfully",
            account
        });
    } catch (err) {
        return res.status(400).json({
            message: "Failed to create account",
            error: err.message
        });
    }
}

module.exports = { createAccountController };