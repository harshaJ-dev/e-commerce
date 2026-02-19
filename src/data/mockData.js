export const categories = {
    electronics: [
        { id: 'smartphones', name: 'Smartphones', icon: 'Smartphone' },
        { id: 'laptops', name: 'Laptops', icon: 'Laptop' },
        { id: 'audio', name: 'Audio', icon: 'Headphones' },
        { id: 'watches', name: 'Watches', icon: 'Watch' }
    ],
    fashion: [
        { id: 'dresses', name: 'Dresses', icon: 'Shirt' },
        { id: 'shoes', name: 'Shoes', icon: 'Footprints' },
        { id: 'bags', name: 'Bags', icon: 'BaggageClaim' },
        { id: 'accessories', name: 'Accessories', icon: 'Gem' }
    ],
    grocery: [
        { id: 'fruits', name: 'Fruits & Veggies', icon: 'Apple' },
        { id: 'dairy', name: 'Dairy & Eggs', icon: 'Milk' },
        { id: 'bakery', name: 'Bakery', icon: 'Croissant' },
        { id: 'snacks', name: 'Snacks', icon: 'Cherry' }
    ]
};

export const products = [
    // Electronics
    {
        id: 1,
        name: 'CyberPhone Pro Max',
        price: 999,
        category: 'smartphones',
        theme: 'electronics',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80',
        description: 'The ultimate tech powerhouse in your palm.',
        rating: 4.8
    },
    {
        id: 2,
        name: 'Neural Laptop 16',
        price: 2499,
        category: 'laptops',
        theme: 'electronics',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80',
        description: 'Unmatched performance for creators.',
        rating: 4.9
    },
    // Fashion
    {
        id: 3,
        name: 'Silk Evening Gown',
        price: 299,
        category: 'dresses',
        theme: 'fashion',
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e62f85a6a?w=500&q=80',
        description: 'Elegant silk gown for special occasions.',
        rating: 4.7
    },
    {
        id: 4,
        name: 'Leather Artisan Boots',
        price: 180,
        category: 'shoes',
        theme: 'fashion',
        image: 'https://images.unsplash.com/photo-1520639889427-8c9430591786?w=500&q=80',
        description: 'Handcrafted leather boots.',
        rating: 4.6
    },
    // Grocery
    {
        id: 5,
        name: 'Organic Farm Box',
        price: 45,
        category: 'fruits',
        theme: 'grocery',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80',
        description: 'Fresh seasonal organic vegetables.',
        rating: 4.9
    },
    {
        id: 6,
        name: 'Artisan Sourdough',
        price: 6,
        category: 'bakery',
        theme: 'grocery',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80',
        description: 'Freshly baked sourdough bread.',
        rating: 4.8
    }
];
