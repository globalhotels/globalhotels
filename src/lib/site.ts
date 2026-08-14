import peaceExterior from "@/assets/peace-exterior.jpg";
import peaceRoom1 from "@/assets/peace-room-1.jpg";
import peaceRoom2 from "@/assets/peace-room-2.jpg";
import peaceRoom3 from "@/assets/peace-room-3.jpg";
import peaceRoom4 from "@/assets/peace-room-4.jpg";
import peaceRoom5 from "@/assets/peace-room-5.jpg";
import peaceRoom6 from "@/assets/peace-room-6.jpg";
import peaceBathroom from "@/assets/peace-bathroom.jpg";
import house5Exterior from "@/assets/house5-exterior.jpg";
import house5Room1 from "@/assets/house5-room-1.jpg";
import house5Room2 from "@/assets/house5-room-2.jpg";
import house5Lounge from "@/assets/house5-lounge.jpg";
import house5Driveway from "@/assets/house5-driveway.jpg";
import house5Driveway2 from "@/assets/house5-driveway-2.jpg";
import mercyExterior from "@/assets/mercy-exterior.jpg";
import mercyRoom1 from "@/assets/mercy-room-1.jpg";
import mercyRoom2 from "@/assets/mercy-room-2.jpg";
import mercyRoom3 from "@/assets/mercy-room-3.jpg";
import mercyHallway from "@/assets/mercy-hallway.jpg";
import mercyDriveway from "@/assets/mercy-driveway.jpg";

export const SITE = {
  name: "Global Hotels Essential Services",
  short: "Global Hotels",
  tagline: "Comfort. Hospitality. Affordable Luxury.",
  location: "Ibara GRA, Abeokuta, Ogun State, Nigeria",
  phone: "+2348035473581",
  phoneDisplay: "+234 803 547 3581",
  whatsapp: "2348035473581",
  email: "booking@globalhotels.ng",
  url: "https://globalhotels.lovable.app",
};

export type Room = {
  name: string;
  price: number;
  beds: string;
  guests: string;
  features: string[];
  image: string;
};

export type Hotel = {
  slug: string;
  name: string;
  tagline: string;
  badge: string;
  description: string;
  intro: string;
  address: string;
  mapQuery: string;
  cover: string;
  gallery: string[];
  amenities: string[];
  rooms: Room[];
};

export const HOTELS: Hotel[] = [
  {
    slug: "peace-villa",
    name: "Peace Villa",
    tagline: "Our flagship boutique address in Ibara GRA",
    badge: "Flagship",
    description:
      "Peace Villa is the flagship of Global Hotels Essential Services — boutique-styled rooms, complimentary breakfast and unmistakably warm service, moments from Abeokuta's business and cultural centre.",
    intro:
      "Designed for guests who want a little more: generous rooms, crisp linens, strong Wi-Fi and a quiet garden courtyard to end the day in. Whether you are visiting Abeokuta for business, a conference at the Presidential Library or a weekend at Olumo Rock, Peace Villa is the address our returning guests ask for by name.",
    address:
      "1, Prof Ope Adekunle Street, off Aderupoko Road, opposite Shishi Cuisine / Lyceum Montessori School, Ibara Housing Estate, Abeokuta 110252, Ogun State.",
    mapQuery: "Prof Ope Adekunle Street, Ibara Housing Estate, Abeokuta, Ogun State",
    cover: peaceRoom3,
    gallery: [peaceRoom3, peaceRoom1, peaceRoom5, peaceRoom6, peaceRoom2, peaceRoom4, peaceBathroom, peaceExterior],
    amenities: [
      "Complimentary breakfast",
      "High-speed Wi-Fi",
      "Air conditioning in every room",
      "Smart TV with satellite channels",
      "En-suite bathroom with hot water",
      "Garden courtyard",
      "Daily housekeeping",
      "Secure parking",
      "24-hour reception & power",
    ],
    rooms: [
      {
        name: "Economy Single",
        price: 25000,
        beds: "1 single bed",
        guests: "1 guest",
        features: ["Air conditioning", "En-suite bathroom", "Smart TV", "Free Wi-Fi", "Breakfast included"],
        image: peaceRoom1,
      },
      {
        name: "Standard",
        price: 30000,
        beds: "1 double bed",
        guests: "2 guests",
        features: ["Air conditioning", "En-suite with hot water", "Smart TV", "Free Wi-Fi", "Work desk", "Breakfast included"],
        image: peaceRoom2,
      },
      {
        name: "Deluxe",
        price: 35000,
        beds: "1 large double bed",
        guests: "2 guests",
        features: ["Extra space & seating", "Premium linens", "Air conditioning", "Smart TV", "Free Wi-Fi", "Breakfast included"],
        image: peaceRoom5,
      },
      {
        name: "Executive",
        price: 50000,
        beds: "1 king bed",
        guests: "2 guests",
        features: ["Our most spacious room", "Private lounge area", "Premium bathroom", "Smart TV", "Free Wi-Fi", "Breakfast included"],
        image: peaceRoom6,
      },
    ],
  },
  {
    slug: "house-5",
    name: "House 5",
    tagline: "Smart, modern rooms at the best value",
    badge: "Best value",
    description:
      "House 5 offers clean, contemporary rooms at our most accessible rates — ideal for business travellers, students and families who want comfort without paying more than they need to.",
    intro:
      "Set inside the quiet Ibara Housing Estate, House 5 keeps things simple and well done: bright modern rooms, reliable air conditioning and Wi-Fi, a comfortable lounge and easy parking. It is our most affordable property and consistently our fastest to fill.",
    address:
      "No. 5 Sobosowemimo Crescent (landmark: former Governor Amosun House, Opic Building), opposite Iyusim School, after Ogun State Housing Corporation, Ibara Housing Estate, Abeokuta 110252, Ogun State.",
    mapQuery: "Sobosowemimo Crescent, Ibara Housing Estate, Abeokuta, Ogun State",
    cover: house5Room1,
    gallery: [house5Room1, house5Room2, house5Lounge, house5Driveway, house5Driveway2, house5Exterior],
    amenities: [
      "Free Wi-Fi",
      "Air conditioning",
      "Smart TV",
      "En-suite bathroom with hot water",
      "Guest lounge",
      "Daily housekeeping",
      "Secure on-site parking",
      "24-hour reception",
      "Workspace-friendly rooms",
    ],
    rooms: [
      {
        name: "Classic Single",
        price: 20000,
        beds: "1 single bed",
        guests: "1 guest",
        features: ["Air conditioning", "En-suite bathroom", "Smart TV", "Free Wi-Fi", "Daily housekeeping"],
        image: house5Room1,
      },
      {
        name: "Standard Room",
        price: 23000,
        beds: "1 double bed",
        guests: "2 guests",
        features: ["Air conditioning", "En-suite with hot water", "Smart TV", "Free Wi-Fi", "Work desk"],
        image: house5Room2,
      },
      {
        name: "Executive",
        price: 28000,
        beds: "1 king bed",
        guests: "2 guests",
        features: ["Largest room at House 5", "Seating area", "Air conditioning", "Smart TV", "Free Wi-Fi"],
        image: house5Lounge,
      },
    ],
  },
  {
    slug: "mercy-haven",
    name: "Mercy Haven",
    tagline: "Elegant rooms and attentive, personal service",
    badge: "Guest favourite",
    description:
      "Mercy Haven pairs bright, freshly finished rooms and pure white bedding with the kind of personal attention that keeps corporate guests returning trip after trip.",
    intro:
      "Quiet, secure and immaculately kept, Mercy Haven is our most requested property for longer stays and conference visits. Expect crisp white linens, calm interiors, dependable power and a team that remembers how you like your morning coffee.",
    address:
      "No. 16 Saidu Balogun Street, behind the former Jumia Travel office, beside Fulham School, Ilugun, Abeokuta 110101, Ogun State.",
    mapQuery: "Saidu Balogun Street, Ilugun, Abeokuta, Ogun State",
    cover: mercyRoom1,
    gallery: [mercyRoom1, mercyRoom2, mercyRoom3, mercyExterior, mercyHallway, mercyDriveway],
    amenities: [
      "Free Wi-Fi",
      "Air conditioning",
      "Pure white premium linens",
      "Smart TV",
      "En-suite bathroom with hot water",
      "Daily housekeeping",
      "Secure parking",
      "24-hour reception",
      "Airport & city transfers on request",
    ],
    rooms: [
      {
        name: "Single",
        price: 20500,
        beds: "1 single bed",
        guests: "1 guest",
        features: ["Air conditioning", "En-suite bathroom", "Smart TV", "Free Wi-Fi", "Daily housekeeping"],
        image: mercyRoom1,
      },
      {
        name: "Standard",
        price: 22000,
        beds: "1 double bed",
        guests: "2 guests",
        features: ["Air conditioning", "White premium linens", "Smart TV", "Free Wi-Fi", "Work desk"],
        image: mercyRoom2,
      },
      {
        name: "Standard Double",
        price: 23000,
        beds: "1 large double bed",
        guests: "2 guests",
        features: ["Extra floor space", "White premium linens", "Air conditioning", "Smart TV", "Free Wi-Fi"],
        image: mercyRoom3,
      },
      {
        name: "Executive",
        price: 24000,
        beds: "1 king bed",
        guests: "2 guests",
        features: ["Most spacious at Mercy Haven", "Seating area", "Premium bathroom", "Smart TV", "Free Wi-Fi"],
        image: mercyHallway,
      },
    ],
  },
];

export const getHotel = (slug?: string) => HOTELS.find((h) => h.slug === slug);

export const priceFrom = (hotel: Hotel) => Math.min(...hotel.rooms.map((r) => r.price));

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const bookRoomLink = (hotelName: string, room: Room) =>
  waLink(
    `Hello ${SITE.short}, I would like to book the ${room.name} room at ${hotelName} (${naira(room.price)} per night). Please confirm availability.`,
  );

export const enquiryLink = (hotelName?: string) =>
  waLink(
    hotelName
      ? `Hello ${SITE.short}, I would like to make a booking enquiry for ${hotelName}.`
      : `Hello ${SITE.short}, I would like to make a booking enquiry.`,
  );

export const mapEmbed = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

export const mapDirections = (query: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
