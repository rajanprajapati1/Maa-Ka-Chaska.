export const categories = [
  ["mains", "Mains", "मुख्य व्यंजन"],
  ["meals", "Meals", "थाली और चावल"],
  ["sides", "Sides", "साथ में"],
  ["sweets", "Sweets", "मिठाई"],
];

export const dishes = [
  {
    id: "paneer-makhani",
    name: "Paneer Makhani",
    hindi: "पनीर मखनी",
    description: "Soft paneer in a rich tomato and butter gravy.",
    category: "mains",
    price: 229,
  },
  {
    id: "dal-tadka",
    name: "Dal Tadka",
    hindi: "दाल तड़का",
    description: "Yellow dal finished with cumin, garlic and a ghee tadka.",
    category: "mains",
    price: 149,
  },
  {
    id: "ghar-ki-thali",
    name: "Ghar Ki Thali",
    hindi: "घर की थाली",
    description: "A homestyle plate of dal, sabzi, rice, roti and a sweet.",
    category: "meals",
    price: 269,
  },
  {
    id: "rajma-chawal",
    name: "Rajma Chawal",
    hindi: "राजमा चावल",
    description: "Slow-cooked rajma served with steamed rice.",
    category: "meals",
    price: 179,
  },
  {
    id: "jeera-rice",
    name: "Jeera Rice",
    hindi: "जीरा चावल",
    description: "Fluffy basmati rice tempered with cumin.",
    category: "sides",
    price: 109,
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    hindi: "गुलाब जामुन",
    description: "Soft dumplings soaked in fragrant cardamom syrup.",
    category: "sweets",
    price: 79,
  },
];

export const reviews = [];

export const faqs = [
  [
    "How do I order?",
    "Choose your dishes and quantities from the menu, then review your request on the Order page. When WhatsApp ordering is available, you can send the prepared message to the kitchen for confirmation.",
  ],
  [
    "Can I see the outlet or collect my order?",
    "Check the Outlet page for the address and hours. Ask the kitchen to confirm pickup before travelling.",
  ],
  [
    "How do I learn about allergens?",
    "Ask the kitchen about ingredients and cross-contact before placing your order. Mention any food allergies when you get in touch.",
  ],
  [
    "When is my order confirmed?",
    "The kitchen confirms availability, the final total and any collection or delivery arrangements directly in the chat.",
  ],
];

export const previewNotice =
  "Sample dishes, prices and illustrative photos. Availability and final prices are confirmed by the kitchen.";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function rupees(amount) {
  return inr.format(amount);
}

export function buildOrderMessage(items) {
  const lines = items.map(({ name, quantity }) => `• ${quantity} × ${name}`);
  return [
    "Namaste Maa Ka Chaska! I'd like to order:",
    "",
    ...lines,
    "",
    "Please confirm availability, the final total, and pickup or delivery options.",
  ].join("\n");
}

export function whatsappUrl(phone, message) {
  return phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    : null;
}
