
const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Menu = require('../models/Menu');

router.get('/:restaurantId', async (req, res) => {
    try {
        const { restaurantId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid restaurant ID'
            });
        }

        const menus = await Menu.find({
            restaurant: restaurantId,
            isAvailable: true
        }).sort({ category: 1, name: 1 });

        res.status(200).json({
            success: true,
            count: menus.length,
            data: menus
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;

