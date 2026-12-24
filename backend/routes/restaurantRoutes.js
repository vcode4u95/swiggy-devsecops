const express = require('express');
const router = express.Router();

const Restaurant = require('../models/Restaurant');

// GET all active restaurants
router.get('/', async (req, res) => {
    try {
        const restaurants = await Restaurant.find({ isActive: true });

        res.status(200).json({
            success: true,
            count: restaurants.length,
            data: restaurants
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
