const mongoose = require("mongoose");
require("dotenv").config({ path: ".env" });

// Import models
const categoryModel = require("./backend/models/categoryModel");
const productModel = require("./backend/models/productModel");
const userModel = require("./backend/models/userModel");

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for seeding");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Sample categories
const categories = [
  {
    categoryName: "Fruits",
    categoryImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc-Wzl5Dq6K2jyuBKMj0em4G6bpfGBBEDNAA&s"
  },
  {
    categoryName: "Vegetables",
    categoryImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM0iy8iGZSckd8nYmYPsnZQCUDYo6MK21qGg&s"
  },
  {
    categoryName: "Dairy",
    categoryImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXJq25crVRYwRcR5Zr07WMOGISzEo-n1A0EQ&s"
  },
  {
    categoryName: "Grains",
    categoryImage: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpn1Hu4CHFS00PM_LAJdT42quwLUtxauUlxw&s "
  }
];

// Sample products
const products = [
  {
    name: "Fresh Apples",
    rate: 120,
    stocks: 50,
    kilogramOption: [0.5, 1, 2],
    url: "https://img.freepik.com/free-psd/close-up-delicious-apples_23-2151868340.jpg?t=st=1754383180~exp=1754386780~hmac=1ec0ef366935ae27cf190493648030aade04398a676fb9b0cabf298824ea29b4",
    public_id: "sample_apples_id"
  },
  {
    name: "Organic Bananas",
    rate: 80,
    stocks: 30,
    kilogramOption: [0.5, 1, 2],
    url: "https://static.sadhguru.org/d/46272/1633511892-1633511891049.jpg",
    public_id: "sample_bananas_id"
  },
  {
    name: "Fresh Carrots",
    rate: 60,
    stocks: 40,
    kilogramOption: [0.5, 1, 2],
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIRuQCL9u5_VN4nG3lRjU84F-rIYm8fiWTmA&s",
    public_id: "sample_carrots_id"
  },
  {
    name: "Milk",
    rate: 50,
    stocks: 25,
    kilogramOption: [1, 2],
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCQu1MsM5LFfIjptHO0r0QPWrRn8B3q4g6vQ&s",
    public_id: "sample_milk_id"
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await categoryModel.deleteMany({});
    await productModel.deleteMany({});
    console.log("Cleared existing data");
    
    // Insert categories
    const insertedCategories = await categoryModel.insertMany(categories);
    console.log(`Inserted ${insertedCategories.length} categories`);
    
    // Insert products with category references
    const productsWithCategories = products.map((product, index) => ({
      ...product,
      category: insertedCategories[index % insertedCategories.length]._id
    }));
    
    const insertedProducts = await productModel.insertMany(productsWithCategories);
    console.log(`Inserted ${insertedProducts.length} products`);
    
    console.log("Database seeded successfully!");
    process.exit(0);
    
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();