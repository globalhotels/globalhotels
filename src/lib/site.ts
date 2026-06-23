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
    address:
      "Ibara Housing Estate (Landmark: Former Governor Amosun House, Opic Building), No. 5 Sobosowemimo Crescent, opposite Iysuim School, after Ogun State Housing Corporation, Ibara, Abeokuta 110252, Ogun State.",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Daily Housekeeping", "Smart TV", "24h Reception", "Workspace"],
    priceFrom: 20000,
  },
  {
    slug: "mercy-haven",
    name: "Mercy Haven",
    tagline: "Elegant hospitality, exceptional service",
    description:
      "Refined interiors and warm, personalised service for guests seeking an elevated stay in Abeokuta.",
    image: "/src/assets/hotel-mercy.jpg",
    address:
      "No. 16 Saidu Balogun Street, behind former Jumia Travel office, beside Fulham School, Ilugun, Abeokuta 110101, Ogun State.",
    amenities: ["Complimentary Breakfast", "Free Wi-Fi", "Lounge Access", "Premium Linens", "Concierge", "Airport Shuttle"],
    priceFrom: 19000,
  },
  {
    slug: "peace-vil",
    name: "Peace Vil",
    tagline: "Boutique calm in the heart of Ibara GRA",
    description:
      "Boutique-style comfort with complimentary breakfast, high-speed Wi-Fi and unmistakably warm service.",
    image: "/src/assets/hotel-peace.jpg",
    address:
      "1, Prof Ope Adekunle, off Aderupoko Road, opposite Shishi Cuisine / Lyceum Montessori School, Ibara Housing Estate, Abeokuta 110252, Ogun State.",
    amenities: ["Complimentary Breakfast", "High-Speed Wi-Fi", "Garden Courtyard", "Daily Housekeeping", "Modern Rooms", "Warm Service"],
    priceFrom: 25000,
  },
] as const;

export type Hotel = (typeof HOTELS)[number];