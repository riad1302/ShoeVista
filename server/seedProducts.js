import mongoose from "mongoose";
import dotenv from "dotenv";
import Products from "./models/productModel.js";

dotenv.config();

const sampleProducts = [
  {
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    brand: "Nike",
    title: "Nike Air Max 270",
    rating: 4.5,
    reviews: 1250,
    sellPrice: 150,
    orders: "2.5k",
    mrp: "180",
    discount: 17,
    category: "Running"
  },
  {
    img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2",
    brand: "Adidas",
    title: "Adidas UltraBoost 22",
    rating: 4.7,
    reviews: 890,
    sellPrice: 180,
    orders: "1.8k",
    mrp: "200",
    discount: 10,
    category: "Running"
  },
  {
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa",
    brand: "Nike",
    title: "Nike Air Jordan 1 Retro",
    rating: 4.9,
    reviews: 3500,
    sellPrice: 170,
    orders: "5k",
    mrp: "190",
    discount: 11,
    category: "Basketball"
  },
  {
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a",
    brand: "Puma",
    title: "Puma RS-X³",
    rating: 4.3,
    reviews: 650,
    sellPrice: 110,
    orders: "1.2k",
    mrp: "130",
    discount: 15,
    category: "Lifestyle"
  },
  {
    img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb",
    brand: "New Balance",
    title: "New Balance 574",
    rating: 4.6,
    reviews: 1100,
    sellPrice: 90,
    orders: "2k",
    mrp: "100",
    discount: 10,
    category: "Lifestyle"
  },
  {
    img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86",
    brand: "Converse",
    title: "Converse Chuck Taylor All Star",
    rating: 4.4,
    reviews: 2800,
    sellPrice: 65,
    orders: "4k",
    mrp: "70",
    discount: 7,
    category: "Casual"
  },
  {
    img: "https://images.unsplash.com/photo-1605348532760-6753d2c43329",
    brand: "Reebok",
    title: "Reebok Classic Leather",
    rating: 4.2,
    reviews: 450,
    sellPrice: 80,
    orders: "800",
    mrp: "90",
    discount: 11,
    category: "Lifestyle"
  },
  {
    img: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb",
    brand: "Asics",
    title: "Asics Gel-Kayano 28",
    rating: 4.8,
    reviews: 720,
    sellPrice: 160,
    orders: "1.5k",
    mrp: "180",
    discount: 11,
    category: "Running"
  },
  {
    img: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6",
    brand: "Vans",
    title: "Vans Old Skool",
    rating: 4.5,
    reviews: 2100,
    sellPrice: 70,
    orders: "3.2k",
    mrp: "75",
    discount: 7,
    category: "Skateboarding"
  },
  {
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    brand: "Nike",
    title: "Nike Air Force 1 '07",
    rating: 4.7,
    reviews: 4200,
    sellPrice: 100,
    orders: "6k",
    mrp: "110",
    discount: 9,
    category: "Lifestyle"
  },
  {
    img: "https://images.unsplash.com/photo-1579338559194-a162d19bf842",
    brand: "Under Armour",
    title: "Under Armour HOVR Phantom 2",
    rating: 4.4,
    reviews: 380,
    sellPrice: 140,
    orders: "600",
    mrp: "150",
    discount: 7,
    category: "Running"
  },
  {
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5",
    brand: "Adidas",
    title: "Adidas Stan Smith",
    rating: 4.6,
    reviews: 3100,
    sellPrice: 85,
    orders: "4.5k",
    mrp: "90",
    discount: 6,
    category: "Tennis"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const existingCount = await Products.countDocuments();
    console.log(`Found ${existingCount} existing products`);

    const insertedProducts = await Products.insertMany(sampleProducts);
    console.log(`Successfully added ${insertedProducts.length} products to the database`);

    console.log("\nSample of inserted products:");
    insertedProducts.slice(0, 3).forEach(product => {
      console.log(`- ${product.brand} ${product.title} (${product.category})`);
    });

    const totalCount = await Products.countDocuments();
    console.log(`\nTotal products in database: ${totalCount}`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();