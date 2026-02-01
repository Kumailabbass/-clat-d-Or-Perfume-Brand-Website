
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Midnight Jasmine",
    category: "Eau de Parfum",
    price: "$185",
    description: "A mysterious bloom that awakens under the silver glow of the full moon.",
    image: "https://picsum.photos/seed/perfume1/600/800",
    notes: ["Jasmine Sambac", "Night-blooming Cereus", "White Musk"]
  },
  {
    id: 2,
    name: "Santal Reserve",
    category: "Extrait de Parfum",
    price: "$240",
    description: "Deep, creamy sandalwood harvested from the ancient groves of Mysore.",
    image: "https://picsum.photos/seed/perfume2/600/800",
    notes: ["Mysore Sandalwood", "Cardamom", "Leather"]
  },
  {
    id: 3,
    name: "Golden Amber",
    category: "Eau de Parfum",
    price: "$195",
    description: "The warmth of a Mediterranean sunset captured in a crystalline vessel.",
    image: "https://picsum.photos/seed/perfume3/600/800",
    notes: ["Baltic Amber", "Vanilla Bean", "Labdanum"]
  },
  {
    id: 4,
    name: "Velvet Rose",
    category: "Eau de Parfum",
    price: "$210",
    description: "Petals softened by morning dew, intertwined with rare oud and spice.",
    image: "https://picsum.photos/seed/perfume4/600/800",
    notes: ["Damask Rose", "Oud", "Praline"]
  }
];
