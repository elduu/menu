import coffee from "@/assets/menu-coffee.jpg";
import burger from "@/assets/menu-burger.jpg";
import dessert from "@/assets/menu-dessert.jpg";
import salad from "@/assets/menu-salad.jpg";
import calamari from "@/assets/menu-calamari.jpg";
import cocktail from "@/assets/menu-cocktail.jpg";
import cappuccino from "@/assets/menu-cappuccino.jpg";
import pizza from "@/assets/menu-pizza.jpg";
import tiramisu from "@/assets/menu-tiramisu.jpg";
import avocadoToast from "@/assets/menu-avocado-toast.jpg";
import matcha from "@/assets/menu-matcha.jpg";
import pasta from "@/assets/menu-pasta.jpg";
import pancakes from "@/assets/menu-pancakes.jpg";

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  image?: string;
  tag?: "Chef's pick" | "New" | "Vegan" | "Spicy";
  isNew?: boolean;
  isDiscounted?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const restaurant = {
  name: "Maison Olive",
  tagline: "Seasonal kitchen · Specialty coffee",
};

// NOTE: This data will eventually be fetched from the backend.
// Keep the shape stable so the UI can swap to a fetcher without changes.
const baseMenu: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    items: [
      { id: "s1", name: "Burrata & Heirloom", description: "Cherry tomatoes, basil oil, sourdough crisp", price: 14, image: salad, tag: "Chef's pick" },
      { id: "s2", name: "Crispy Calamari", description: "Lemon aioli, smoked paprika, fresh herbs", price: 12, image: calamari },
      { id: "s3", name: "Roasted Beet Tartare", description: "Hazelnut, goat cheese, balsamic pearls", price: 11, tag: "Vegan" },
      { id: "s4", name: "Avocado Toast", description: "Sourdough, smashed avocado, poached egg, chives", price: 10, image: avocadoToast, isNew: true, tag: "New" },
    ],
  },
  {
    id: "meals",
    label: "Mains",
    items: [
      { id: "m1", name: "Truffle Smash Burger", description: "Aged cheddar, caramelized onion, hand-cut fries", price: 19, image: burger, tag: "Chef's pick" },
      { id: "m2", name: "Margherita Napoletana", description: "San Marzano, fior di latte, fresh basil", price: 16, image: pizza, originalPrice: 20, isDiscounted: true },
      { id: "m3", name: "Pan-Seared Salmon", description: "Citrus glaze, fennel salad, lemon beurre blanc", price: 24 },
      { id: "m4", name: "Pasta Carbonara", description: "Guanciale, pecorino, cracked pepper, egg yolk", price: 18, image: pasta, isNew: true, tag: "New" },
    ],
  },
  {
    id: "coffee",
    label: "Coffee",
    items: [
      { id: "c1", name: "Flat White", description: "Double ristretto, silky steamed milk", price: 4.5, image: coffee },
      { id: "c2", name: "Cappuccino", description: "House blend, velvety foam, biscotti", price: 4, image: cappuccino },
      { id: "c3", name: "Cold Brew", description: "12-hour steeped, smooth & chocolatey", price: 4.5, tag: "New", isNew: true },
      { id: "c4", name: "Iced Matcha Latte", description: "Ceremonial grade matcha, oat milk, honey", price: 5.5, image: matcha, isNew: true, tag: "New" },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      { id: "d1", name: "Aperol Spritz", description: "Aperol, prosecco, soda, orange", price: 11, image: cocktail, originalPrice: 14, isDiscounted: true },
      { id: "d2", name: "Garden Gimlet", description: "Gin, cucumber, basil, lime", price: 12 },
      { id: "d3", name: "Hibiscus Lemonade", description: "House-pressed, mint, sparkling", price: 6 },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      { id: "de1", name: "Molten Chocolate", description: "Vanilla bean ice cream, fresh berries", price: 9, image: dessert, tag: "Chef's pick" },
      { id: "de2", name: "Classic Tiramisu", description: "Mascarpone, espresso-soaked ladyfingers, cocoa", price: 8, image: tiramisu, originalPrice: 11, isDiscounted: true },
      { id: "de3", name: "Lemon Olive Oil Cake", description: "Candied citrus, crème fraîche", price: 7 },
      { id: "de4", name: "Berry Pancake Stack", description: "Buttermilk pancakes, maple, fresh berries", price: 9, image: pancakes, isNew: true, tag: "New" },
    ],
  },
];

const newItems = baseMenu.flatMap((c) => c.items.filter((i) => i.isNew));
const discountedItems = baseMenu.flatMap((c) => c.items.filter((i) => i.isDiscounted));

export const menu: MenuCategory[] = [
  { id: "new", label: "✨ New", items: newItems },
  { id: "discounted", label: "🔥 Deals", items: discountedItems },
  ...baseMenu,
];
