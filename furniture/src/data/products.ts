import sofaImg from '@/assets/sofa.jpg';
import diningTableImg from '@/assets/dining-table.jpg';
import bedImg from '@/assets/bed.jpg';
import deskImg from '@/assets/desk.jpg';
import bookshelfImg from '@/assets/bookshelf.jpg';
import coffeeTableImg from '@/assets/coffee-table.jpg';
import wardrobeImg from '@/assets/wardrobe.jpg';
import tvStandImg from '@/assets/tv-stand.jpg';
import accentChairImg from '@/assets/accent-chair.jpg';
import kitchenCabinetImg from '@/assets/kitchen-cabinet.jpg';
import sideTableImg from '@/assets/side-table.jpg';
import barStoolImg from '@/assets/bar-stool.jpg';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Modern Sofa",
    description: "Elegant 3-seater sofa with premium fabric upholstery. Perfect for contemporary living spaces with excellent back support.",
    price: 45000,
    image: sofaImg,
    category: "Living Room"
  },
  {
    id: 2,
    name: "Dining Table Set",
    description: "Solid wood dining table with 6 chairs. Durable construction with beautiful natural finish for family gatherings.",
    price: 65000,
    image: diningTableImg,
    category: "Dining Room"
  },
  {
    id: 3,
    name: "Queen Bed Frame",
    description: "Luxurious queen-size bed with padded headboard. Sturdy frame with elegant design for restful nights.",
    price: 38000,
    image: bedImg,
    category: "Bedroom"
  },
  {
    id: 4,
    name: "Office Desk",
    description: "Spacious work desk with built-in drawers. Ergonomic design perfect for home office or study room.",
    price: 22000,
    image: deskImg,
    category: "Office"
  },
  {
    id: 5,
    name: "Bookshelf",
    description: "Tall wooden bookshelf with 5 shelves. Ideal for organizing books, decor items, and personal collections.",
    price: 15000,
    image: bookshelfImg,
    category: "Storage"
  },
  {
    id: 6,
    name: "Coffee Table",
    description: "Modern glass-top coffee table with wooden base. Adds sophistication to any living room setup.",
    price: 12000,
    image: coffeeTableImg,
    category: "Living Room"
  },
  {
    id: 7,
    name: "Wardrobe",
    description: "Large wardrobe with mirror doors and hanging space. Perfect storage solution for bedroom organization.",
    price: 42000,
    image: wardrobeImg,
    category: "Bedroom"
  },
  {
    id: 8,
    name: "TV Stand",
    description: "Contemporary TV stand with cable management. Features open shelves and closed compartments for media devices.",
    price: 18000,
    image: tvStandImg,
    category: "Living Room"
  },
  {
    id: 9,
    name: "Accent Chair",
    description: "Stylish accent chair with velvet upholstery. Comfortable seating that adds character to any room.",
    price: 16000,
    image: accentChairImg,
    category: "Living Room"
  },
  {
    id: 10,
    name: "Kitchen Cabinet",
    description: "Modular kitchen cabinet with soft-close doors. Maximize your kitchen storage with this practical solution.",
    price: 35000,
    image: kitchenCabinetImg,
    category: "Kitchen"
  },
  {
    id: 11,
    name: "Side Table",
    description: "Compact bedside table with drawer. Perfect companion for bedroom with sleek minimalist design.",
    price: 8500,
    image: sideTableImg,
    category: "Bedroom"
  },
  {
    id: 12,
    name: "Bar Stool Set",
    description: "Set of 2 adjustable bar stools. Modern design with comfortable cushioned seats for kitchen counters.",
    price: 14000,
    image: barStoolImg,
    category: "Dining Room"
  }
];
