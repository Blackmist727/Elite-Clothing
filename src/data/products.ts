export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  sizes: string[];
  colors: string[];
  stock: number;
  rating: number;
  reviews: number;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Oversized Hoodie",
    description: "Stay warm and stylish with this premium black hoodie—perfect for everyday wear. Made from heavy-weight cotton for a luxurious feel.",
    price: 4500,
    originalPrice: 5500,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey", "Olive"],
    stock: 5,
    rating: 4.8,
    reviews: 124,
    isNew: true
  },
  {
    id: "2",
    name: "Streetwear Cargo Pants",
    description: "Durable and comfortable cargo pants with multiple utility pockets. Designed for the urban explorer.",
    price: 3800,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800"
    ],
    sizes: ["30", "32", "34", "36"],
    colors: ["Khaki", "Black"],
    stock: 12,
    rating: 4.5,
    reviews: 89
  },
  {
    id: "3",
    name: "Essential Graphic Tee",
    description: "A staple for any wardrobe. Features our signature logo on the chest. 100% organic cotton.",
    price: 1500,
    originalPrice: 2000,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Black"],
    stock: 3,
    rating: 4.9,
    reviews: 210,
    isNew: true
  },
  {
    id: "4",
    name: "Urban Running Sneakers",
    description: "Lightweight and breathable sneakers perfect for both running and casual city walks.",
    price: 6500,
    category: "Shoes",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800"
    ],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: ["Red/Black", "All White"],
    stock: 8,
    rating: 4.7,
    reviews: 156
  },
  {
    id: "5",
    name: "Classic Denim Jacket",
    description: "Timeless denim jacket with a modern fit. Features distressed details for a vintage look.",
    price: 5200,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=800"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Blue Wash", "Black"],
    stock: 15,
    rating: 4.6,
    reviews: 92
  },
  {
    id: "6",
    name: "Minimalist Crossbody Bag",
    description: "Keep your essentials close with this sleek, water-resistant crossbody bag.",
    price: 2200,
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800"
    ],
    sizes: ["One Size"],
    colors: ["Black", "Navy"],
    stock: 20,
    rating: 4.4,
    reviews: 45
  }
];
