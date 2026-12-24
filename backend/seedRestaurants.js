
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Restaurant = require('./models/Restaurant');

const restaurants = [
    {
        name: 'Biryani House',
        image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c',
        cuisine: ['Biryani', 'North Indian'],
        rating: 4.3,
        deliveryTime: '30-35 mins',
        priceForTwo: 300,
        offer: '20% OFF'
    },
    {
        name: 'Pizza Paradise',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591',
        cuisine: ['Pizza', 'Italian'],
        rating: 4.2,
        deliveryTime: '25-30 mins',
        priceForTwo: 400,
        offer: 'Flat 15% OFF'
    },
    {
        name: 'Burger Junction',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
        cuisine: ['Burgers', 'Fast Food'],
        rating: 4.1,
        deliveryTime: '20-25 mins',
        priceForTwo: 250,
        offer: 'Buy 1 Get 1'
    },
    {
        name: 'South Spice',
        image: 'https://images.unsplash.com/photo-1630383249896-424e482df921',
        cuisine: ['South Indian', 'Dosa'],
        rating: 4.4,
        deliveryTime: '25-30 mins',
        priceForTwo: 200,
        offer: '10% OFF'
    },
    {
        name: 'Chinese Wok',
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246',
        cuisine: ['Chinese', 'Asian'],
        rating: 4.0,
        deliveryTime: '30-35 mins',
        priceForTwo: 350,
        offer: 'Flat 20% OFF'
    },
    {
        name: 'Sweet Treats',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307',
        cuisine: ['Desserts', 'Sweets'],
        rating: 4.5,
        deliveryTime: '20-25 mins',
        priceForTwo: 200,
        offer: '15% OFF'
    },
    {
        name: 'Rolls & More',
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f',
        cuisine: ['Rolls', 'Fast Food'],
        rating: 4.1,
        deliveryTime: '25-30 mins',
        priceForTwo: 220,
        offer: '10% OFF'
    },
    {
        name: 'Punjabi Tadka',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d',
        cuisine: ['North Indian', 'Punjabi'],
        rating: 4.3,
        deliveryTime: '35-40 mins',
        priceForTwo: 450,
        offer: 'Flat 15% OFF'
    }
];

const seedRestaurants = async () => {
    try {
        await connectDB();

        // Avoid duplicate records when running the seed again
        for (const restaurant of restaurants) {
            await Restaurant.updateOne(
                { name: restaurant.name },
                { $set: restaurant },
                { upsert: true }
            );
        }

        console.log('Restaurant data inserted successfully!');
        console.log(`Total restaurants seeded: ${restaurants.length}`);

    } catch (error) {
        console.error('Seeding failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedRestaurants();

