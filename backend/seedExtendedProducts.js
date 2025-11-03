const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  // ============ SMARTPHONES (10) ============
  {
    name: "iPhone 15 Pro Max",
    description: "The ultimate iPhone with titanium design, A17 Pro chip, and advanced camera system.",
    price: 145000,
    originalPrice: 165000,
    category: "smartphones",
    brand: "Apple",
    stock: 25,
    images: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500"],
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
    description: "Flagship Samsung phone with S Pen, 200MP camera, and all-day battery.",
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
    name: "Google Pixel 8 Pro",
    description: "Google's AI-powered smartphone with exceptional camera and pure Android experience.",
    price: 118000,
    category: "smartphones",
    brand: "Google",
    stock: 22,
    images: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"],
    specifications: {
      "Display": "6.7-inch LTPO OLED",
      "Processor": "Google Tensor G3",
      "RAM": "12GB",
      "Storage": "256GB",
      "Camera": "50MP Main + 48MP Ultrawide"
    },
    isFeatured: false
  },
  {
    name: "OnePlus 12",
    description: "Flagship killer with Snapdragon 8 Gen 3, 100W fast charging, and Hasselblad camera.",
    price: 95000,
    originalPrice: 110000,
    category: "smartphones",
    brand: "OnePlus",
    stock: 28,
    images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"],
    specifications: {
      "Display": "6.82-inch AMOLED",
      "Processor": "Snapdragon 8 Gen 3",
      "RAM": "16GB",
      "Storage": "512GB",
      "Camera": "50MP Hasselblad Triple Camera"
    },
    discount: 14
  },
  {
    name: "Xiaomi 14 Pro",
    description: "Premium Xiaomi flagship with Leica optics and stunning display.",
    price: 88000,
    category: "smartphones",
    brand: "Xiaomi",
    stock: 32,
    images: ["https://images.unsplash.com/photo-1592286927505-675a0ccb4682?w=500"],
    specifications: {
      "Display": "6.73-inch AMOLED",
      "Processor": "Snapdragon 8 Gen 3",
      "RAM": "12GB",
      "Storage": "256GB",
      "Camera": "50MP Leica Triple Camera"
    }
  },
  {
    name: "iPhone 14 Plus",
    description: "Large display iPhone with A15 Bionic chip and excellent battery life.",
    price: 98000,
    originalPrice: 115000,
    category: "smartphones",
    brand: "Apple",
    stock: 18,
    images: ["https://images.unsplash.com/photo-1678652197070-14d28a319ea9?w=500"],
    specifications: {
      "Display": "6.7-inch Super Retina XDR",
      "Processor": "A15 Bionic",
      "RAM": "6GB",
      "Storage": "128GB",
      "Camera": "12MP Dual Camera"
    },
    discount: 15
  },
  {
    name: "Samsung Galaxy Z Fold 5",
    description: "Revolutionary foldable phone with multitasking capabilities.",
    price: 185000,
    category: "smartphones",
    brand: "Samsung",
    stock: 12,
    images: ["https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500"],
    specifications: {
      "Display": "7.6-inch Foldable AMOLED",
      "Processor": "Snapdragon 8 Gen 2",
      "RAM": "12GB",
      "Storage": "512GB",
      "Camera": "50MP Triple Camera"
    },
    isFeatured: true
  },
  {
    name: "Oppo Find X6 Pro",
    description: "Premium camera phone with Hasselblad collaboration.",
    price: 92000,
    category: "smartphones",
    brand: "Oppo",
    stock: 20,
    images: ["https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500"],
    specifications: {
      "Display": "6.82-inch AMOLED",
      "Processor": "Snapdragon 8 Gen 2",
      "RAM": "12GB",
      "Storage": "256GB",
      "Camera": "50MP Hasselblad Triple Camera"
    }
  },
  {
    name: "Vivo X100 Pro",
    description: "Photography flagship with Zeiss optics and advanced imaging.",
    price: 86000,
    category: "smartphones",
    brand: "Vivo",
    stock: 25,
    images: ["https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500"],
    specifications: {
      "Display": "6.78-inch AMOLED",
      "Processor": "MediaTek Dimensity 9300",
      "RAM": "12GB",
      "Storage": "256GB",
      "Camera": "50MP Zeiss Triple Camera"
    }
  },
  {
    name: "Motorola Edge 40 Pro",
    description: "Clean Android experience with flagship specs and competitive pricing.",
    price: 68000,
    originalPrice: 80000,
    category: "smartphones",
    brand: "Motorola",
    stock: 30,
    images: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"],
    specifications: {
      "Display": "6.67-inch OLED",
      "Processor": "Snapdragon 8 Gen 2",
      "RAM": "12GB",
      "Storage": "256GB",
      "Camera": "50MP Triple Camera"
    },
    discount: 15
  },

  // ============ LAPTOPS (10) ============
  {
    name: "MacBook Pro 14-inch M3",
    description: "Supercharged for pros with M3 chip and Liquid Retina XDR display.",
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
    description: "Premium Windows laptop with InfinityEdge display and powerful performance.",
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
    }
  },
  {
    name: "HP Spectre x360",
    description: "Convertible laptop with stunning 2-in-1 design and premium build.",
    price: 165000,
    originalPrice: 190000,
    category: "laptops",
    brand: "HP",
    stock: 18,
    images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"],
    specifications: {
      "Display": "14-inch OLED Touchscreen",
      "Processor": "Intel Core i7-1355U",
      "RAM": "16GB",
      "Storage": "1TB SSD",
      "Battery": "Up to 17 hours"
    },
    discount: 13
  },
  {
    name: "Lenovo ThinkPad X1 Carbon",
    description: "Business ultrabook with legendary keyboard and durability.",
    price: 178000,
    category: "laptops",
    brand: "Lenovo",
    stock: 22,
    images: ["https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500"],
    specifications: {
      "Display": "14-inch 2.8K OLED",
      "Processor": "Intel Core i7-1365U",
      "RAM": "16GB",
      "Storage": "512GB SSD",
      "Weight": "1.12kg"
    },
    isFeatured: false
  },
  {
    name: "ASUS ROG Zephyrus G14",
    description: "Compact gaming laptop with AMD Ryzen 9 and RTX 4060.",
    price: 195000,
    category: "laptops",
    brand: "Asus",
    stock: 16,
    images: ["https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500"],
    specifications: {
      "Display": "14-inch QHD+ 165Hz",
      "Processor": "AMD Ryzen 9 7940HS",
      "RAM": "32GB",
      "Storage": "1TB SSD",
      "Graphics": "NVIDIA RTX 4060"
    }
  },
  {
    name: "Microsoft Surface Laptop 5",
    description: "Elegant ultraportable with PixelSense touchscreen.",
    price: 155000,
    originalPrice: 175000,
    category: "laptops",
    brand: "Microsoft",
    stock: 20,
    images: ["https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500"],
    specifications: {
      "Display": "13.5-inch PixelSense",
      "Processor": "Intel Core i7-1255U",
      "RAM": "16GB",
      "Storage": "512GB SSD",
      "Battery": "Up to 18 hours"
    },
    discount: 11
  },
  {
    name: "Acer Swift 3",
    description: "Affordable and powerful ultrabook for everyday productivity.",
    price: 85000,
    category: "laptops",
    brand: "Acer",
    stock: 35,
    images: ["https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500"],
    specifications: {
      "Display": "14-inch FHD IPS",
      "Processor": "Intel Core i5-1335U",
      "RAM": "8GB",
      "Storage": "512GB SSD",
      "Weight": "1.25kg"
    }
  },
  {
    name: "Razer Blade 15",
    description: "Gaming powerhouse with RTX 4070 and premium aluminum chassis.",
    price: 285000,
    category: "laptops",
    brand: "Razer",
    stock: 10,
    images: ["https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500"],
    specifications: {
      "Display": "15.6-inch QHD 240Hz",
      "Processor": "Intel Core i9-13950HX",
      "RAM": "32GB",
      "Storage": "1TB SSD",
      "Graphics": "NVIDIA RTX 4070"
    },
    isFeatured: true
  },
  {
    name: "LG Gram 17",
    description: "Incredibly lightweight 17-inch laptop with all-day battery.",
    price: 168000,
    category: "laptops",
    brand: "LG",
    stock: 14,
    images: ["https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500"],
    specifications: {
      "Display": "17-inch WQXGA IPS",
      "Processor": "Intel Core i7-1360P",
      "RAM": "16GB",
      "Storage": "1TB SSD",
      "Weight": "1.35kg"
    }
  },
  {
    name: "MacBook Air M2",
    description: "Strikingly thin and fast with M2 chip and Liquid Retina display.",
    price: 138000,
    originalPrice: 155000,
    category: "laptops",
    brand: "Apple",
    stock: 28,
    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500"],
    specifications: {
      "Display": "13.6-inch Liquid Retina",
      "Processor": "Apple M2",
      "RAM": "8GB",
      "Storage": "256GB SSD",
      "Battery": "Up to 18 hours"
    },
    discount: 11
  },

  // ============ AUDIO (10) ============
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise cancellation with exceptional sound quality.",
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
    description: "Active Noise Cancellation and Personalized Spatial Audio.",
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
    }
  },
  {
    name: "Bose QuietComfort Ultra",
    description: "Premium comfort with world-class noise cancellation.",
    price: 48000,
    category: "audio",
    brand: "Bose",
    stock: 30,
    images: ["https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500"],
    specifications: {
      "Type": "Over-ear wireless",
      "Noise Cancellation": "Advanced ANC",
      "Battery": "24 hours",
      "Connectivity": "Bluetooth 5.3",
      "Weight": "254g"
    },
    isFeatured: false
  },
  {
    name: "Sennheiser Momentum 4",
    description: "Audiophile-grade sound with adaptive noise cancellation.",
    price: 38000,
    originalPrice: 45000,
    category: "audio",
    brand: "Sennheiser",
    stock: 25,
    images: ["https://images.unsplash.com/photo-1545127398-14699f92334b?w=500"],
    specifications: {
      "Type": "Over-ear wireless",
      "Noise Cancellation": "Adaptive ANC",
      "Battery": "60 hours",
      "Connectivity": "Bluetooth 5.2",
      "Driver": "42mm"
    },
    discount: 16
  },
  {
    name: "Beats Studio Pro",
    description: "Premium sound by Apple with personalized spatial audio.",
    price: 35000,
    category: "audio",
    brand: "Beats",
    stock: 40,
    images: ["https://images.unsplash.com/photo-1577174881658-0f30157d1221?w=500"],
    specifications: {
      "Type": "Over-ear wireless",
      "Noise Cancellation": "Active ANC",
      "Battery": "40 hours",
      "Connectivity": "Bluetooth 5.3",
      "Compatibility": "iOS & Android"
    }
  },
  {
    name: "JBL Live 660NC",
    description: "Affordable ANC headphones with powerful JBL sound.",
    price: 18000,
    originalPrice: 22000,
    category: "audio",
    brand: "JBL",
    stock: 55,
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"],
    specifications: {
      "Type": "Over-ear wireless",
      "Noise Cancellation": "Active ANC",
      "Battery": "50 hours",
      "Connectivity": "Bluetooth 5.0",
      "Weight": "250g"
    },
    discount: 18
  },
  {
    name: "Samsung Galaxy Buds2 Pro",
    description: "Intelligent ANC earbuds with 360 Audio.",
    price: 22000,
    category: "audio",
    brand: "Samsung",
    stock: 48,
    images: ["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500"],
    specifications: {
      "Type": "In-ear wireless",
      "Noise Cancellation": "Intelligent ANC",
      "Battery": "5 hours (18 with case)",
      "Connectivity": "Bluetooth 5.3",
      "Water Resistance": "IPX7"
    }
  },
  {
    name: "Audio-Technica ATH-M50xBT2",
    description: "Studio-quality sound in wireless form for professionals.",
    price: 32000,
    category: "audio",
    brand: "Audio-Technica",
    stock: 20,
    images: ["https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500"],
    specifications: {
      "Type": "Over-ear wireless",
      "Driver": "45mm",
      "Battery": "50 hours",
      "Connectivity": "Bluetooth 5.0",
      "Codec": "AAC, LDAC"
    }
  },
  {
    name: "Jabra Elite 85h",
    description: "Smart ANC headphones with AI-powered sound.",
    price: 29000,
    originalPrice: 35000,
    category: "audio",
    brand: "Jabra",
    stock: 32,
    images: ["https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500"],
    specifications: {
      "Type": "Over-ear wireless",
      "Noise Cancellation": "SmartSound ANC",
      "Battery": "36 hours",
      "Connectivity": "Bluetooth 5.0",
      "Voice Assistant": "Alexa, Siri, Google"
    },
    discount: 17
  },
  {
    name: "Sony WF-1000XM5",
    description: "Premium truly wireless earbuds with best-in-class ANC.",
    price: 35000,
    category: "audio",
    brand: "Sony",
    stock: 38,
    images: ["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500"],
    specifications: {
      "Type": "In-ear wireless",
      "Noise Cancellation": "Industry-leading ANC",
      "Battery": "8 hours (24 with case)",
      "Connectivity": "Bluetooth 5.3",
      "Driver": "Dynamic Driver X"
    },
    isFeatured: true
  },

  // ============ PREVIOUS PRODUCTS (10) ============
  {
    name: "iPad Pro 12.9-inch",
    description: "The ultimate iPad experience with M2 chip and Liquid Retina XDR display.",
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
      "Camera": "12MP Wide, 10MP Ultra Wide"
    },
    isFeatured: true,
    discount: 14
  },
  {
    name: "Canon EOS R6 Mark II",
    description: "Full-frame mirrorless camera with 24.2MP sensor.",
    price: 285000,
    category: "cameras",
    brand: "Canon",
    stock: 8,
    images: ["https://images.unsplash.com/photo-1606933248387-5f16dd5e10bb?w=500"],
    specifications: {
      "Sensor": "24.2MP Full-frame CMOS",
      "Video": "8K at 30fps",
      "Autofocus": "Dual Pixel CMOS AF II",
      "ISO": "100-102400"
    }
  },
  {
    name: "PlayStation 5",
    description: "Next-gen gaming console with ultra-high speed SSD.",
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
      "Frame Rate": "Up to 120fps"
    },
    isFeatured: true,
    discount: 13
  },
  {
    name: "Apple Watch Series 9",
    description: "Advanced health and fitness features with Always-On Retina display.",
    price: 48000,
    category: "wearables",
    brand: "Apple",
    stock: 40,
    images: ["https://images.unsplash.com/photo-1434493907317-a46b5bbe7834?w=500"],
    specifications: {
      "Display": "Always-On Retina LTPO OLED",
      "Processor": "S9 SiP",
      "Sensors": "ECG, Blood Oxygen",
      "Battery": "Up to 18 hours"
    }
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Product.deleteMany();
    console.log('🗑️  Cleared existing products');

    await Product.insertMany(products);
    console.log(`✅ Added ${products.length} products:`);
    console.log('   📱 10 Smartphones');
    console.log('   💻 10 Laptops');
    console.log('   🎧 10 Audio Devices');
    console.log('   📦 4 Other Products');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedProducts();