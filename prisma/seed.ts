import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Starting seed...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@shopease.com" },
    update: {},
    create: {
      email: "admin@shopease.com",
      name: "Admin User",
      password: hashedPassword,
      role: "ADMIN",
    },
  });
  console.log("✅ Admin user created");

  // Create categories
  const categories = [
    {
      name: "Electronics",
      slug: "electronics",
      description: "Latest gadgets and electronic devices",
    },
    {
      name: "Fashion",
      slug: "fashion",
      description: "Trending fashion and apparel",
    },
    {
      name: "Home & Living",
      slug: "home",
      description: "Home decor and essentials",
    },
    {
      name: "Beauty",
      slug: "beauty",
      description: "Beauty and personal care products",
    },
    {
      name: "Sports",
      slug: "sports",
      description: "Sports equipment and fitness gear",
    },
    {
      name: "Books",
      slug: "books",
      description: "Books and educational materials",
    },
  ];

  const createdCategories = [];
  for (const category of categories) {
    const created = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
    createdCategories.push(created);
  }
  console.log("✅ Categories created");

  // Create products
  const products = [
    // Electronics
    {
      name: "Wireless Bluetooth Headphones",
      slug: "wireless-bluetooth-headphones",
      description:
        "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.",
      price: 2499,
      comparePrice: 3999,
      stock: 50,
      categoryId: createdCategories[0].id,
      tags: ["audio", "wireless", "headphones"],
      featured: true,
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
            alt: "Wireless Headphones",
            order: 0,
          },
        ],
      },
    },
    {
      name: "Smartphone 128GB",
      slug: "smartphone-128gb",
      description:
        "Latest smartphone with 6.5-inch AMOLED display, 48MP triple camera, and fast charging. Experience flagship performance at an affordable price.",
      price: 15999,
      comparePrice: 19999,
      stock: 30,
      categoryId: createdCategories[0].id,
      tags: ["mobile", "smartphone", "android"],
      featured: true,
    },
    {
      name: "Smart Watch Fitness Tracker",
      slug: "smart-watch-fitness-tracker",
      description:
        "Feature-packed smartwatch with heart rate monitoring, sleep tracking, GPS, and 7-day battery life. Stay connected and healthy.",
      price: 3999,
      comparePrice: 5999,
      stock: 40,
      categoryId: createdCategories[0].id,
      tags: ["wearable", "smartwatch", "fitness"],
      featured: true,
    },
    // Fashion
    {
      name: "Classic Cotton T-Shirt",
      slug: "classic-cotton-tshirt",
      description:
        "Premium 100% cotton t-shirt with perfect fit and breathable fabric. Available in multiple colors. A wardrobe essential.",
      price: 499,
      comparePrice: 799,
      stock: 100,
      categoryId: createdCategories[1].id,
      tags: ["clothing", "tshirt", "casual"],
      featured: false,
    },
    {
      name: "Denim Jeans Regular Fit",
      slug: "denim-jeans-regular-fit",
      description:
        "Comfortable denim jeans with regular fit, premium fabric, and timeless style. Perfect for everyday wear.",
      price: 1299,
      comparePrice: 1999,
      stock: 60,
      categoryId: createdCategories[1].id,
      tags: ["clothing", "jeans", "denim"],
      featured: false,
    },
    // Home & Living
    {
      name: "LED Desk Lamp",
      slug: "led-desk-lamp",
      description:
        "Adjustable LED desk lamp with multiple brightness levels, USB charging port, and eye-care technology. Perfect for study or work.",
      price: 1499,
      comparePrice: 2499,
      stock: 45,
      categoryId: createdCategories[2].id,
      tags: ["lighting", "desk", "led"],
      featured: true,
    },
    {
      name: "Ceramic Coffee Mug Set",
      slug: "ceramic-coffee-mug-set",
      description:
        "Set of 4 premium ceramic coffee mugs with ergonomic handle. Dishwasher and microwave safe. Start your day right.",
      price: 799,
      comparePrice: 1299,
      stock: 80,
      categoryId: createdCategories[2].id,
      tags: ["kitchenware", "mugs", "coffee"],
      featured: false,
    },
    // Beauty
    {
      name: "Natural Face Serum",
      slug: "natural-face-serum",
      description:
        "Premium anti-aging face serum with vitamin C, hyaluronic acid, and natural ingredients. Visible results in 4 weeks.",
      price: 1999,
      comparePrice: 2999,
      stock: 35,
      categoryId: createdCategories[3].id,
      tags: ["skincare", "serum", "beauty"],
      featured: true,
    },
    // Sports
    {
      name: "Yoga Mat Premium",
      slug: "yoga-mat-premium",
      description:
        "Extra thick yoga mat with non-slip surface, eco-friendly material, and carrying strap. Perfect for yoga and fitness.",
      price: 1299,
      comparePrice: 1999,
      stock: 55,
      categoryId: createdCategories[4].id,
      tags: ["fitness", "yoga", "exercise"],
      featured: false,
    },
    // Books
    {
      name: "Programming Fundamentals Guide",
      slug: "programming-fundamentals-guide",
      description:
        "Comprehensive guide to programming fundamentals. Perfect for beginners and students. Learn at your own pace.",
      price: 599,
      comparePrice: 999,
      stock: 70,
      categoryId: createdCategories[5].id,
      tags: ["books", "programming", "education"],
      featured: false,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }
  console.log("✅ Products created");

  console.log("🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
