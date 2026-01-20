import { Product } from "@/types/product";
import headphonesImg from "@/assets/product-headphones-lifestyle.jpg";
import watchImg from "@/assets/product-watch-lifestyle.jpg";
import bagImg from "@/assets/product-bag-lifestyle.jpg";
import keyboardImg from "@/assets/product-keyboard-lifestyle.jpg";
import speakerImg from "@/assets/product-speaker-lifestyle.jpg";
import mouseImg from "@/assets/product-mouse-lifestyle.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Pro Headphones",
    description: "Premium noise-canceling headphones with exceptional sound quality and 30-hour battery life. Perfect for music lovers and professionals.",
    price: 299.99,
    image: headphonesImg,
    category: "Audio",
    inStock: true,
    rating: 4.8,
    reviews: 1247,
  },
  {
    id: "2",
    name: "Smart Fitness Watch",
    description: "Advanced fitness tracking with heart rate monitor, GPS, and water resistance. Track your health goals in style.",
    price: 249.99,
    image: watchImg,
    category: "Wearables",
    inStock: true,
    rating: 4.6,
    reviews: 892,
  },
  {
    id: "3",
    name: "Premium Leather Bag",
    description: "Handcrafted leather laptop bag with multiple compartments. Professional design meets functionality.",
    price: 179.99,
    image: bagImg,
    category: "Accessories",
    inStock: true,
    rating: 4.9,
    reviews: 567,
  },
  {
    id: "4",
    name: "Mechanical Keyboard Pro",
    description: "RGB backlit mechanical keyboard with premium switches. Ultimate typing experience for professionals and gamers.",
    price: 159.99,
    image: keyboardImg,
    category: "Electronics",
    inStock: false,
    rating: 4.7,
    reviews: 1034,
  },
  {
    id: "5",
    name: "Portable Bluetooth Speaker",
    description: "360-degree sound with deep bass and 12-hour battery. Take your music anywhere with waterproof design.",
    price: 89.99,
    image: speakerImg,
    category: "Audio",
    inStock: true,
    rating: 4.5,
    reviews: 723,
  },
  {
    id: "6",
    name: "Ergonomic Wireless Mouse",
    description: "Precision tracking with ergonomic design. Silent clicks and long battery life for comfortable all-day use.",
    price: 49.99,
    image: mouseImg,
    category: "Electronics",
    inStock: true,
    rating: 4.4,
    reviews: 445,
  },
];

export const categories = ["All", "Audio", "Wearables", "Accessories", "Electronics"];
