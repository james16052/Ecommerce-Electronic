const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  {
    name: "iPhone 15 Pro Max",
    description: "The ultimate iPhone with titanium design, A17 Pro chip, and advanced camera system. Features ProMotion display with 120Hz refresh rate.",
    price: 145000,
    originalPrice: 165000,
    category: "smartphones",
    brand: "Apple",
    stock: 25,
    images: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500", "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500"],
    specifications: {
      "Display": "6.7-inch Super Retina XDR",
      "Processor": "A17 Pro chip",
      "RAM": "8GB",
      "Storage": "256GB",
      "Camera": "48MP Main, 12MP Ultra Wide"
    },
    isFeatured: true,
    discount: 12
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Flagship Samsung phone with S Pen, 200MP camera, and all-day battery. Premium titanium frame with Gorilla Glass Victus 2.",
    price: 135000,
    originalPrice: 155000,
    category: "smartphones",
    brand: "Samsung",
    stock: 30,
    images: ["https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500"],
    specifications: {
      "Display": "6.8-inch Dynamic AMOLED 2X",
      "Processor": "Snapdragon 8 Gen 3",
      "RAM": "12GB",
      "Storage": "512GB",
      "Camera": "200MP Main + 50MP Telephoto"
    },
    isFeatured: true,
    discount: 13
  },
  {
    name: "MacBook Pro 14-inch M3",
    description: "Supercharged for pros with M3 chip. Up to 22 hours battery life. Liquid Retina XDR display with ProMotion.",
    price: 245000,
    originalPrice: 280000,
    category: "laptops",
    brand: "Apple",
    stock: 15,
    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500"],
    specifications: {
      "Display": "14.2-inch Liquid Retina XDR",
      "Processor": "Apple M3",
      "RAM": "16GB",
      "Storage": "512GB SSD",
      "Battery": "Up to 22 hours"
    },
    isFeatured: true,
    discount: 12
  },
  {
    name: "Dell XPS 15",
    description: "Premium Windows laptop with InfinityEdge display. Powered by 13th Gen Intel Core processors for maximum performance.",
    price: 185000,
    category: "laptops",
    brand: "Dell",
    stock: 20,
    images: ["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500"],
    specifications: {
      "Display": "15.6-inch FHD+",
      "Processor": "Intel Core i7-13700H",
      "RAM": "16GB DDR5",
      "Storage": "512GB SSD",
      "Graphics": "NVIDIA RTX 4050"
    },
    isFeatured: false
  },
  {
    name: "iPad Pro 12.9-inch",
    description: "The ultimate iPad experience with M2 chip and Liquid Retina XDR display. Perfect for creative professionals.",
    price: 125000,
    originalPrice: 145000,
    category: "tablets",
    brand: "Apple",
    stock: 18,
    images: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"],
    specifications: {
      "Display": "12.9-inch Liquid Retina XDR",
      "Processor": "Apple M2",
      "Storage": "256GB",
      "Camera": "12MP Wide, 10MP Ultra Wide",
      "Battery": "Up to 10 hours"
    },
    isFeatured: true,
    discount: 14
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise cancellation with exceptional sound quality. 30-hour battery life with quick charging.",
    price: 42000,
    originalPrice: 50000,
    category: "audio",
    brand: "Sony",
    stock: 45,
    images: ["https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500"],
    specifications: {
      "Type": "Over-ear wireless",
      "Noise Cancellation": "Advanced ANC",
      "Battery": "30 hours",
      "Connectivity": "Bluetooth 5.2",
      "Weight": "250g"
    },
    isFeatured: true,
    discount: 16
  },
  {
    name: "AirPods Pro 2nd Gen",
    description: "Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio. MagSafe charging case.",
    price: 28000,
    category: "audio",
    brand: "Apple",
    stock: 50,
    images: ["https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500"],
    specifications: {
      "Type": "In-ear wireless",
      "Noise Cancellation": "Active ANC",
      "Battery": "6 hours (30 with case)",
      "Connectivity": "Bluetooth 5.3",
      "Water Resistance": "IPX4"
    },
    isFeatured: false
  },
  {
    name: "Canon EOS R6 Mark II",
    description: "Full-frame mirrorless camera with 24.2MP sensor. Advanced autofocus and 8K video recording capabilities.",
    price: 285000,
    category: "cameras",
    brand: "Canon",
    stock: 8,
    images: ["https://images.unsplash.com/photo-1606933248387-5f16dd5e10bb?w=500"],
    specifications: {
      "Sensor": "24.2MP Full-frame CMOS",
      "Video": "8K at 30fps",
      "Autofocus": "Dual Pixel CMOS AF II",
      "ISO": "100-102400",
      "Screen": "3.0-inch vari-angle touchscreen"
    },
    isFeatured: false
  },
  {
    name: "PlayStation 5",
    description: "Next-gen gaming console with ultra-high speed SSD and ray tracing. Experience lightning-fast loading.",
    price: 65000,
    originalPrice: 75000,
    category: "gaming",
    brand: "Sony",
    stock: 35,
    images: ["https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500"],
    specifications: {
      "Storage": "825GB SSD",
      "Graphics": "10.28 TFLOPs",
      "Resolution": "Up to 8K",
      "Frame Rate": "Up to 120fps",
      "Ray Tracing": "Hardware accelerated"
    },
    isFeatured: true,
    discount: 13
  },
  {
    name: "Apple Watch Series 9",
    description: "Advanced health and fitness features. Always-On Retina display. Carbon neutral with multiple band options.",
    price: 48000,
    category: "wearables",
    brand: "Apple",
    stock: 40,
    images: ["https://images.unsplash.com/photo-1434493907317-a46b5bbe7834?w=500"],
    specifications: {
      "Display": "Always-On Retina LTPO OLED",
      "Processor": "S9 SiP",
      "Sensors": "ECG, Blood Oxygen, Heart Rate",
      "Battery": "Up to 18 hours",
      "Water Resistance": "50 meters"
    },
    isFeatured: false
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany();
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    await Product.insertMany(products);
    console.log('✅ Added 10 sample products');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedProducts();