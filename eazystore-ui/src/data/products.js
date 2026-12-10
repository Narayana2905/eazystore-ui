const products = [
  {
    productid: 1,
    name: "Wireless Headphones",
    description: "Premium wireless headphones with noise cancellation.",
    price: 49.99,
    imageUrl: "https://picsum.photos/seed/headphones/150",
    popularity: "95"
  },
  {
    productid: 2,
    name: "Smart Watch",
    description: "Smart watch with fitness tracking and heart rate monitoring.",
    price: 79.99,
    imageUrl: "https://picsum.photos/seed/watch/150",
    popularity: "92"
  },
  {
    productid: 3,
    name: "Bluetooth Speaker",
    description: "Portable speaker with powerful bass and clear sound.",
    price: 34.50,
    imageUrl: "https://picsum.photos/seed/speaker/150",
    popularity: "88"
  },
  {
    productid: 4,
    name: "Gaming Mouse",
    description: "Ergonomic gaming mouse with customizable RGB lighting.",
    price: 24.99,
    imageUrl: "https://picsum.photos/seed/mouse/150",
    popularity: "86"
  },
  {
    productid: 5,
    name: "Mechanical Keyboard",
    description: "Mechanical keyboard with tactile switches and backlighting.",
    price: 59.99,
    imageUrl: "https://picsum.photos/seed/keyboard/150",
    popularity: "90"
  },
  {
    productid: 6,
    name: "Laptop Backpack",
    description: "Water-resistant backpack with a padded laptop compartment.",
    price: 39.99,
    imageUrl: "https://picsum.photos/seed/backpack/150",
    popularity: "82"
//   },
//   {
//     productid: 7,
//     name: "USB-C Hub",
//     description: "Multiport USB-C hub with HDMI and USB connectivity.",
//     price: 29.99,
//     imageUrl: "https://picsum.photos/seed/hub/150",
//     popularity: "80"
//   },
//   {
//     productid: 8,
//     name: "Portable SSD",
//     description: "Fast external SSD for secure data storage and backups.",
//     price: 89.99,
//     imageUrl: "https://picsum.photos/seed/ssd/150",
//     popularity: "94"
//   },
//   {
//     productid: 9,
//     name: "Webcam HD",
//     description: "Full HD webcam for video calls and online meetings.",
//     price: 44.99,
//     imageUrl: "https://picsum.photos/seed/webcam/150",
//     popularity: "78"
//   },
//   {
//     productid: 10,
//     name: "Wireless Charger",
//     description: "Fast wireless charging pad for compatible smartphones.",
//     price: 19.99,
//     imageUrl: "https://picsum.photos/seed/charger/150",
//     popularity: "85"
//   },
//   {
//     productid: 11,
//     name: "Running Shoes",
//     description: "Lightweight running shoes with comfortable cushioning.",
//     price: 64.99,
//     imageUrl: "https://picsum.photos/seed/shoes/150",
//     popularity: "91"
//   },
//   {
//     productid: 12,
//     name: "Travel Mug",
//     description: "Insulated stainless steel mug that keeps drinks hot or cold.",
//     price: 14.99,
//     imageUrl: "https://picsum.photos/seed/mug/150",
//     popularity: "76"
//   },
//   {
//     productid: 13,
//     name: "Desk Lamp",
//     description: "Adjustable LED desk lamp with multiple brightness settings.",
//     price: 27.50,
//     imageUrl: "https://picsum.photos/seed/lamp/150",
//     popularity: "79"
//   },
//   {
//     productid: 14,
//     name: "Fitness Tracker",
//     description: "Activity tracker with sleep monitoring and step counting.",
//     price: 54.99,
//     imageUrl: "https://picsum.photos/seed/tracker/150",
//     popularity: "87"
//   },
//   {
//     productid: 15,
//     name: "Coffee Maker",
//     description: "Compact coffee machine for freshly brewed coffee at home.",
//     price: 69.99,
//     imageUrl: "https://picsum.photos/seed/coffee/150",
//     popularity: "89"
//   },
//   {
//     productid: 16,
//     name: "Sunglasses",
//     description: "Modern UV-protection sunglasses with stylish frames.",
//     price: 22.99,
//     imageUrl: "https://picsum.photos/seed/sunglasses/150",
//     popularity: "74"
//   },
//   {
//     productid: 17,
//     name: "Water Bottle",
//     description: "Reusable insulated water bottle with leakproof design.",
//     price: 18.50,
//     imageUrl: "https://picsum.photos/seed/bottle/150",
//     popularity: "83"
//   },
//   {
//     productid: 18,
//     name: "Tablet Stand",
//     description: "Foldable adjustable stand for tablets and smartphones.",
//     price: 16.99,
//     imageUrl: "https://picsum.photos/seed/stand/150",
//     popularity: "72"
//   },
//   {
//     productid: 19,
//     name: "Power Bank",
//     description: "High-capacity portable power bank with fast charging.",
//     price: 32.99,
//     imageUrl: "https://picsum.photos/seed/powerbank/150",
//     popularity: "93"
//   },
//   {
//     productid: 20,
//     name: "Electric Toothbrush",
//     description: "Rechargeable electric toothbrush with multiple cleaning modes.",
//     price: 42.99,
//     imageUrl: "https://picsum.photos/seed/toothbrush/150",
//     popularity: "81"
//   },
//   {
//     productid: 21,
//     name: "Air Purifier",
//     description: "Compact air purifier with HEPA filtration technology.",
//     price: 119.99,
//     imageUrl: "https://picsum.photos/seed/purifier/150",
//     popularity: "96"
//   },
//   {
//     productid: 22,
//     name: "Yoga Mat",
//     description: "Non-slip exercise mat for yoga and home workouts.",
//     price: 25.99,
//     imageUrl: "https://picsum.photos/seed/yogamat/150",
//     popularity: "77"
//   },
//   {
//     productid: 23,
//     name: "Digital Camera",
//     description: "Compact digital camera for everyday photography.",
//     price: 199.99,
//     imageUrl: "https://picsum.photos/seed/camera/150",
//     popularity: "97"
//   },
//   {
//     productid: 24,
//     name: "Smart Bulb",
//     description: "Wi-Fi enabled smart LED bulb with adjustable colors.",
//     price: 12.99,
//     imageUrl: "https://picsum.photos/seed/bulb/150",
//     popularity: "84"
//   },
//   {
//     productid: 25,
//     name: "Wall Clock",
//     description: "Minimalist modern wall clock for home decoration.",
//     price: 21.99,
//     imageUrl: "https://picsum.photos/seed/clock/150",
//     popularity: "69"
//   },
//   {
//     productid: 26,
//     name: "Electric Kettle",
//     description: "Fast-boiling electric kettle with automatic shut-off.",
//     price: 35.99,
//     imageUrl: "https://picsum.photos/seed/kettle/150",
//     popularity: "88"
//   },
//   {
//     productid: 27,
//     name: "Gaming Controller",
//     description: "Wireless gaming controller with responsive buttons.",
//     price: 45.99,
//     imageUrl: "https://picsum.photos/seed/controller/150",
//     popularity: "90"
//   },
//   {
//     productid: 28,
//     name: "Desk Organizer",
//     description: "Multi-compartment desk organizer for office supplies.",
//     price: 17.99,
//     imageUrl: "https://picsum.photos/seed/organizer/150",
//     popularity: "71"
//   },
//   {
//     productid: 29,
//     name: "Mini Projector",
//     description: "Portable mini projector for home entertainment.",
//     price: 149.99,
//     imageUrl: "https://picsum.photos/seed/projector/150",
//     popularity: "86"
//   },
//   {
//     productid: 30,
//     name: "Electric Blender",
//     description: "Powerful kitchen blender for smoothies and food preparation.",
//     price: 55.99,
//     imageUrl: "https://picsum.photos/seed/blender/150",
//     popularity: "87"
  }
];

export default products;