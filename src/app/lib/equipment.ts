
export interface Equipment {
  id: number;
  name: string;
  category: string;
  location: string;
  price: number;
  rentalType: string;
  available: boolean;
  image: string;
  createdAt: string;
  popularity: number;
  description: string;
}

export const equipment: Equipment[] = [
  {
    id: 1,
    name: "Professional Excavator",
    category: "Construction",
    location: "Dhaka",
    price: 8500,
    rentalType: "Daily",
    available: true,
    image:
      "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=900&q=85",
    createdAt: "2026-11-15",
    popularity: 95,
    description:
      "A professional excavator suitable for construction projects, digging, earthmoving, and heavy-duty site work.",
  },
  {
    id: 2,
    name: "Canon EOS R6 Camera",
    category: "Photography",
    location: "Chattogram",
    price: 2500,
    rentalType: "Daily",
    available: true,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&q=85",
    createdAt: "2026-11-10",
    popularity: 80,
    description:
      "A professional Canon EOS R6 camera suitable for photography, events, portraits, and video production.",
  },
  {
    id: 3,
    name: "Heavy Duty Tractor",
    category: "Agriculture",
    location: "Sylhet",
    price: 5000,
    rentalType: "Weekly",
    available: false,
    image:
      "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=900&q=85",
    createdAt: "2026-11-17",
    popularity: 60,
    description:
      "A heavy-duty tractor designed for agricultural work, farming, land preparation, and field operations.",
  },
];
