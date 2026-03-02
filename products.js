// Demo product data with real-time images from Unsplash/Pexels
// You can replace image URLs with your own Cloudinary links later.

const PRODUCTS = [
  {
    id: "w1",
    title: "Oversized Streetwear Hoodie",
    subtitle: "Unisex · Winter Collection",
    category: "Men",
    price: 1499,
    rating: 4.6,
    badge: "New",
    image:
      "https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "w2",
    title: "Classic Denim Jacket",
    subtitle: "Regular Fit · Mid Wash",
    category: "Men",
    price: 1899,
    rating: 4.4,
    badge: "Trending",
    image:
      "https://images.pexels.com/photos/7697343/pexels-photo-7697343.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "w3",
    title: "Floral Summer Dress",
    subtitle: "Fit & Flare · Lightweight",
    category: "Women",
    price: 1599,
    rating: 4.7,
    badge: "Bestseller",
    image:
      "https://images.pexels.com/photos/7691125/pexels-photo-7691125.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "w4",
    title: "Co-ord Lounge Set",
    subtitle: "Soft Cotton · Everyday",
    category: "Women",
    price: 1799,
    rating: 4.5,
    badge: "New",
    image:
      "https://images.pexels.com/photos/7671169/pexels-photo-7671169.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f1",
    title: "Minimalist Sneakers",
    subtitle: "All-day Comfort · Unisex",
    category: "Footwear",
    price: 2199,
    rating: 4.8,
    badge: "Hot",
    image:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f2",
    title: "Chunky Platform Sneakers",
    subtitle: "Statement · Street Style",
    category: "Footwear",
    price: 2499,
    rating: 4.5,
    badge: "Trending",
    image:
      "https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "a1",
    title: "Analog Leather Watch",
    subtitle: "Water Resistant · 3 Years Warranty",
    category: "Accessories",
    price: 1999,
    rating: 4.3,
    badge: "Classic",
    image:
      "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "a2",
    title: "Everyday Backpack",
    subtitle: "Laptop Compatible · 25L",
    category: "Accessories",
    price: 1299,
    rating: 4.2,
    badge: "Value",
    image:
      "https://images.pexels.com/photos/3746211/pexels-photo-3746211.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

