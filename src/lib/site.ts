export const SITE = {
  name: "Global Hotels Nigeria",
  short: "Global Hotels",
  tagline: "Comfort. Hospitality. Affordable Luxury.",
  location: "Ibara GRA, Abeokuta, Ogun State, Nigeria",
  phone: "+2348035473581",
  phoneDisplay: "+234 803 547 3581",
  whatsapp: "2348035473581",
  email: "reservations@globalhotelsng.com",
};

export const HOTELS = [
  {
    slug: "house-5",
    name: "House 5",
    tagline: "Modern comfort, effortless stay",
    description:
      "Contemporary rooms designed for travellers who want comfort and value without compromise.",
    image: "/src/assets/hotel-house5.jpg",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Daily Housekeeping", "Smart TV", "24h Reception", "Workspace"],
    priceFrom: 35000,
  },
  {
    slug: "mercy-haven",
    name: "Mercy Haven",
    tagline: "Elegant hospitality, exceptional service",
    description:
      "Refined interiors and warm, personalised service for guests seeking an elevated stay in Abeokuta.",
    image: "/src/assets/hotel-mercy.jpg",
    amenities: ["Complimentary Breakfast", "Free Wi-Fi", "Lounge Access", "Premium Linens", "Concierge", "Airport Shuttle"],
    priceFrom: 55000,
  },
  {
    slug: "peace-vil",
    name: "Peace Vil",
    tagline: "Boutique calm in the heart of Ibara GRA",
    description:
      "Boutique-style comfort with complimentary breakfast, high-speed Wi-Fi and unmistakably warm service.",
    image: "/src/assets/hotel-peace.jpg",
    amenities: ["Complimentary Breakfast", "High-Speed Wi-Fi", "Garden Courtyard", "Daily Housekeeping", "Modern Rooms", "Warm Service"],
    priceFrom: 45000,
  },
] as const;

export type Hotel = (typeof HOTELS)[number];