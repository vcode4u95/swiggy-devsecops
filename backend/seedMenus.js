
const mongoose = require('mongoose');
require('dotenv').config();

const Restaurant = require('./models/Restaurant');
const Menu = require('./models/Menu');

const menuData = {
    'Biryani House': [
        {
            name: 'Chicken Dum Biryani',
            description: 'Aromatic basmati rice cooked with chicken and spices.',
            category: 'Biryani',
            foodType: 'Non-Veg',
            variants: [
                { name: 'Half', price: 160 },
                { name: 'Full', price: 280 }
            ],
            rating: 4.5
        },
        {
            name: 'Veg Biryani',
            description: 'Fragrant basmati rice cooked with fresh vegetables.',
            category: 'Biryani',
            foodType: 'Veg',
            variants: [
                { name: 'Half', price: 120 },
                { name: 'Full', price: 210 }
            ],
            rating: 4.2
        }
    ],

    'Pizza Paradise': [
        {
            name: 'Margherita Pizza',
            description: 'Classic pizza topped with cheese and tomato sauce.',
            category: 'Pizza',
            foodType: 'Veg',
            variants: [
                { name: 'Regular', price: 149 },
                { name: 'Medium', price: 249 },
                { name: 'Large', price: 349 }
            ],
            rating: 4.3
        },
        {
            name: 'Farmhouse Pizza',
            description: 'Pizza loaded with vegetables and cheese.',
            category: 'Pizza',
            foodType: 'Veg',
            variants: [
                { name: 'Regular', price: 199 },
                { name: 'Medium', price: 299 },
                { name: 'Large', price: 399 }
            ],
            rating: 4.5
        }
    ],

    'Burger Junction': [
        {
            name: 'Veg Cheese Burger',
            description: 'Crispy vegetable patty with cheese.',
            category: 'Burgers',
            foodType: 'Veg',
            variants: [
                { name: 'Regular', price: 99 },
                { name: 'Large', price: 149 }
            ],
            rating: 4.2
        },
        {
            name: 'Chicken Burger',
            description: 'Juicy chicken patty with fresh vegetables.',
            category: 'Burgers',
            foodType: 'Non-Veg',
            variants: [
                { name: 'Regular', price: 129 },
                { name: 'Large', price: 179 }
            ],
            rating: 4.4
        }
    ],

    'South Spice': [
        {
            name: 'Masala Dosa',
            description: 'Crispy dosa filled with spiced potato masala.',
            category: 'South Indian',
            foodType: 'Veg',
            variants: [
                { name: 'Regular', price: 90 },
                { name: 'Large', price: 130 }
            ],
            rating: 4.5
        },
        {
            name: 'Idli Sambar',
            description: 'Soft steamed idlis served with sambar.',
            category: 'South Indian',
            foodType: 'Veg',
            variants: [
                { name: '2 Pieces', price: 50 },
                { name: '4 Pieces', price: 90 }
            ],
            rating: 4.3
        }
    ],

    'Chinese Wok': [
        {
            name: 'Veg Hakka Noodles',
            description: 'Stir-fried noodles with vegetables.',
            category: 'Chinese',
            foodType: 'Veg',
            variants: [
                { name: 'Half', price: 100 },
                { name: 'Full', price: 180 }
            ],
            rating: 4.2
        },
        {
            name: 'Chicken Fried Rice',
            description: 'Fried rice tossed with chicken and sauces.',
            category: 'Chinese',
            foodType: 'Non-Veg',
            variants: [
                { name: 'Half', price: 130 },
                { name: 'Full', price: 220 }
            ],
            rating: 4.4
        }
    ],

    'Sweet Treats': [
        {
            name: 'Chocolate Brownie',
            description: 'Rich and fudgy chocolate brownie.',
            category: 'Desserts',
            foodType: 'Veg',
            variants: [
                { name: '1 Piece', price: 80 },
                { name: '2 Pieces', price: 150 }
            ],
            rating: 4.5
        },
        {
            name: 'Gulab Jamun',
            description: 'Soft milk-solid dumplings in sugar syrup.',
            category: 'Desserts',
            foodType: 'Veg',
            variants: [
                { name: '2 Pieces', price: 50 },
                { name: '4 Pieces', price: 90 }
            ],
            rating: 4.6
        }
    ],

    'Rolls & More': [
        {
            name: 'Paneer Kathi Roll',
            description: 'Spiced paneer wrapped in a soft flatbread.',
            category: 'Rolls',
            foodType: 'Veg',
            variants: [
                { name: 'Regular', price: 110 },
                { name: 'Large', price: 160 }
            ],
            rating: 4.3
        },
        {
            name: 'Chicken Kathi Roll',
            description: 'Spiced chicken wrapped in a soft flatbread.',
            category: 'Rolls',
            foodType: 'Non-Veg',
            variants: [
                { name: 'Regular', price: 130 },
                { name: 'Large', price: 180 }
            ],
            rating: 4.5
        }
    ],

    'Punjabi Tadka': [
        {
            name: 'Paneer Butter Masala',
            description: 'Paneer cooked in a rich buttery tomato gravy.',
            category: 'North Indian',
            foodType: 'Veg',
            variants: [
                { name: 'Half', price: 160 },
                { name: 'Full', price: 280 }
            ],
            rating: 4.5
        },
        {
            name: 'Dal Makhani',
            description: 'Slow-cooked black lentils in a creamy gravy.',
            category: 'North Indian',
            foodType: 'Veg',
            variants: [
                { name: 'Half', price: 130 },
                { name: 'Full', price: 230 }
            ],
            rating: 4.4
        }
    ]
};

const seedMenus = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB connected successfully!');

        let totalProcessed = 0;

        for (const [restaurantName, items] of Object.entries(menuData)) {
            const restaurant = await Restaurant.findOne({
                name: restaurantName
            });

            if (!restaurant) {
                console.log(`Restaurant not found: ${restaurantName}`);
                continue;
            }

            for (const item of items) {
                await Menu.updateOne(
                    {
                        restaurant: restaurant._id,
                        name: item.name
                    },
                    {
                        $set: {
                            ...item,
                            restaurant: restaurant._id,
                            isAvailable: true
                        }
                    },
                    { upsert: true }
                );

                totalProcessed++;
            }

            console.log(`Menu processed: ${restaurantName}`);
        }

        console.log(`Total menu items processed: ${totalProcessed}`);
    } catch (error) {
        console.error('Menu seeding failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedMenus();

