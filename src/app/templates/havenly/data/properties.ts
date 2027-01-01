import photo1 from "../images/prop-1.webp";
import photo2 from "../images/prop-2.webp";
import photo3 from "../images/prop-3.webp";
import photo4 from "../images/prop-4.webp";
import photo5 from "../images/prop-5.webp";
import photo6 from "../images/prop-6.webp";
export type ListingMode = "rent" | "sale";
export type PropertyType = "Apartment" | "House" | "Townhouse" | "Loft" | "Villa";

export interface Property {
  id: string;
  title: string;
  address: string;
  neighborhood: string;
  mode: ListingMode;
  type: PropertyType;
  price: number;
  beds: number;
  baths: number;
  areaSqm: number;
  badge?: "Promotion" | "Featured" | "New";
  image: string;
  lat: number;
  lng: number;
  featuredRank: number;
  yearBuilt: number;
  petFriendly: boolean;
  parking: string;
  description: string;
  amenities: string[];
  agent: {
    name: string;
    role: string;
    phone: string;
    email: string;
  };
}

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: "prop-1",
    title: "Modern Downtown Apartment",
    address: "3517 W. Gray St, Brookhaven, NY 06901",
    neighborhood: "Downtown Brookhaven",
    mode: "rent",
    type: "Apartment",
    price: 1500,
    beds: 3,
    baths: 1,
    areaSqm: 74,
    badge: "Promotion",
    image: photo1.src,
    lat: 41.0586,
    lng: -73.5419,
    featuredRank: 1,
    yearBuilt: 2021,
    petFriendly: true,
    parking: "1 Underground Spot",
    description:
      "Bright corner apartment with acoustic triple-pane windows, pale oak floors, stone countertops, and a quick four-minute walk to Brookhaven Central Station.",
    amenities: ["Central AC", "In-Unit Laundry", "Bike Storage", "Rooftop Deck", "Smart Locks"],
    agent: {
      name: "Claire Bennett",
      role: "Senior Leasing Advisor",
      phone: "+1 (800) 428-3659",
      email: "claire@havenly.com",
    },
  },
  {
    id: "prop-2",
    title: "Skyline Balcony Residence",
    address: "1256 Pine Road, North Stamford, CT 06903",
    neighborhood: "North Brookhaven",
    mode: "rent",
    type: "Apartment",
    price: 2200,
    beds: 3,
    baths: 2,
    areaSqm: 89,
    image: photo2.src,
    lat: 41.1062,
    lng: -73.5625,
    featuredRank: 2,
    yearBuilt: 2023,
    petFriendly: true,
    parking: "EV Garage Space",
    description:
      "Architectural high-ceiling apartment framed by wraparound glass balconies, minimalist matte-black fixtures, and sunlit open-plan living.",
    amenities: ["Private Balcony", "EV Charging", "Concierge Desk", "Fitness Studio", "Fiber Internet"],
    agent: {
      name: "David Mercer",
      role: "Residential Specialist",
      phone: "+1 (800) 428-3662",
      email: "david@havenly.com",
    },
  },
  {
    id: "prop-3",
    title: "The Willow Apartments",
    address: "3821 Elm Street, Pound Ridge, NY 10576",
    neighborhood: "Westside Terrace",
    mode: "rent",
    type: "Townhouse",
    price: 3100,
    beds: 5,
    baths: 2,
    areaSqm: 138,
    image: photo3.src,
    lat: 41.2094,
    lng: -73.5798,
    featuredRank: 3,
    yearBuilt: 2019,
    petFriendly: false,
    parking: "2 Private Spots",
    description:
      "Generous brick residence tailored for growing households, featuring a chef's island kitchen, fenced courtyard garden, and top-tier school district zoning.",
    amenities: ["Private Garden", "Dishwasher", "Walk-In Pantry", "Heating Zones", "Storage Locker"],
    agent: {
      name: "Rachel Kim",
      role: "Neighborhood Partner",
      phone: "+1 (800) 428-3665",
      email: "rachel@havenly.com",
    },
  },
  {
    id: "prop-4",
    title: "Cozy Suburban Family Home",
    address: "2458 E. Maple Ave, Bedford Hills, NY 10507",
    neighborhood: "Harborview Heights",
    mode: "rent",
    type: "House",
    price: 1750,
    beds: 4,
    baths: 2,
    areaSqm: 112,
    badge: "Promotion",
    image: photo4.src,
    lat: 41.1585,
    lng: -73.6581,
    featuredRank: 4,
    yearBuilt: 2020,
    petFriendly: true,
    parking: "Driveway + Garage",
    description:
      "Warm timber-and-stone family residence tucked on a quiet tree-lined street minutes from weekend farmers markets, trails, and neighborhood cafés.",
    amenities: ["Patio Deck", "Fireplace", "Pet Friendly", "Mudroom", "Smart Thermostat"],
    agent: {
      name: "Claire Bennett",
      role: "Senior Leasing Advisor",
      phone: "+1 (800) 428-3659",
      email: "claire@havenly.com",
    },
  },
  {
    id: "prop-5",
    title: "Sunlit Glass Park Loft",
    address: "88 Riverbend Blvd, White Plains, NY 10601",
    neighborhood: "Downtown Brookhaven",
    mode: "rent",
    type: "Loft",
    price: 2650,
    beds: 2,
    baths: 2,
    areaSqm: 96,
    badge: "New",
    image: photo5.src,
    lat: 41.0339,
    lng: -73.7629,
    featuredRank: 5,
    yearBuilt: 2024,
    petFriendly: true,
    parking: "Valet Option",
    description:
      "Minimalist loft living with floor-to-ceiling windows, gallery-white walls, acoustic privacy, and immediate park access right outside the lobby.",
    amenities: ["Floor-to-Ceiling Glass", "Co-Working Lounge", "Doorman", "Yoga Room", "Keyless Entry"],
    agent: {
      name: "David Mercer",
      role: "Residential Specialist",
      phone: "+1 (800) 428-3662",
      email: "david@havenly.com",
    },
  },
  {
    id: "prop-6",
    title: "Cornerstone Garden Residence",
    address: "412 Oak Hollow Rd, New Canaan, CT 06840",
    neighborhood: "Oak Hollow",
    mode: "rent",
    type: "Apartment",
    price: 1980,
    beds: 2,
    baths: 1,
    areaSqm: 81,
    image: photo6.src,
    lat: 41.1468,
    lng: -73.4948,
    featuredRank: 6,
    yearBuilt: 2022,
    petFriendly: true,
    parking: "Covered Spot",
    description:
      "Quiet stone-facade boutique building surrounded by manicured hedges, blending classic commuter convenience with serene suburban comfort.",
    amenities: ["Courtyard Lounge", "Washer/Dryer", "Parcel Room", "High-Speed WiFi", "Heated Floors"],
    agent: {
      name: "Rachel Kim",
      role: "Neighborhood Partner",
      phone: "+1 (800) 428-3665",
      email: "rachel@havenly.com",
    },
  },
  {
    id: "prop-7",
    title: "Harborview Penthouse Suite",
    address: "190 Beacon Way, Greenwich, CT 06830",
    neighborhood: "Harborview Heights",
    mode: "sale",
    type: "Apartment",
    price: 685000,
    beds: 3,
    baths: 2,
    areaSqm: 148,
    badge: "Featured",
    image: photo5.src,
    lat: 41.0262,
    lng: -73.6282,
    featuredRank: 1,
    yearBuilt: 2023,
    petFriendly: true,
    parking: "2 Heated Garage Spots",
    description:
      "Turnkey penthouse residence featuring custom walnut millwork, sunlit southern exposure, private terrace, and low monthly HOA dues.",
    amenities: ["Private Terrace", "Concierge", "Wine Chiller", "Radiant Heating", "EV Charger"],
    agent: {
      name: "David Mercer",
      role: "Senior Sales Director",
      phone: "+1 (800) 428-3662",
      email: "david@havenly.com",
    },
  },
  {
    id: "prop-8",
    title: "Modern Cedar Estate Home",
    address: "74 Whispering Pines, Wilton, CT 06897",
    neighborhood: "North Brookhaven",
    mode: "sale",
    type: "House",
    price: 920000,
    beds: 4,
    baths: 3,
    areaSqm: 226,
    badge: "Promotion",
    image: photo4.src,
    lat: 41.1954,
    lng: -73.4379,
    featuredRank: 2,
    yearBuilt: 2021,
    petFriendly: true,
    parking: "2-Car Garage",
    description:
      "Sun-drenched architectural home on a half-acre landscaped parcel with vaulted living ceilings, solar readiness, and a finished studio wing.",
    amenities: ["Half-Acre Yard", "Solar Ready", "Chef Kitchen", "Home Office", "Covered Porch"],
    agent: {
      name: "Rachel Kim",
      role: "Neighborhood Partner",
      phone: "+1 (800) 428-3665",
      email: "rachel@havenly.com",
    },
  },
  {
    id: "prop-9",
    title: "Brookhaven Corner Townhome",
    address: "510 Liberty Ave, Norwalk, CT 06850",
    neighborhood: "Westside Terrace",
    mode: "sale",
    type: "Townhouse",
    price: 540000,
    beds: 3,
    baths: 2,
    areaSqm: 152,
    badge: "New",
    image: photo3.src,
    lat: 41.1177,
    lng: -73.4082,
    featuredRank: 3,
    yearBuilt: 2020,
    petFriendly: true,
    parking: "Attached Garage",
    description:
      "Low-maintenance brick townhome with open dining space, abundant natural light, private patio, and effortless highway & rail access.",
    amenities: ["Attached Garage", "Private Patio", "Stainless Appliances", "Walk-In Closets"],
    agent: {
      name: "Claire Bennett",
      role: "Sales Advisor",
      phone: "+1 (800) 428-3659",
      email: "claire@havenly.com",
    },
  },
  {
    id: "prop-10",
    title: "The Mercer Architectural Flat",
    address: "294 Summit St, Darien, CT 06820",
    neighborhood: "Oak Hollow",
    mode: "sale",
    type: "Loft",
    price: 495000,
    beds: 2,
    baths: 2,
    areaSqm: 108,
    image: photo2.src,
    lat: 41.0787,
    lng: -73.4693,
    featuredRank: 4,
    yearBuilt: 2022,
    petFriendly: false,
    parking: "Reserved Garage",
    description:
      "Boutique architectural flat designed for effortless modern living with crisp plaster finishes, balcony views, and walk-to-coffee convenience.",
    amenities: ["Glass Balcony", "Gym Access", "Smart HVAC", "Elevator", "Storage Unit"],
    agent: {
      name: "David Mercer",
      role: "Senior Sales Director",
      phone: "+1 (800) 428-3662",
      email: "david@havenly.com",
    },
  },
];

export const QUICK_SEARCH_LINKS = [
  { label: "Apartments for rent in Brookhaven – Modern & Affordable", filter: { mode: "rent" as ListingMode, type: "Apartment", query: "" } },
  { label: "Modern apartments in Downtown – Close to Everything", filter: { mode: "rent" as ListingMode, type: "All", query: "Downtown" } },
  { label: "Family homes for rent – Perfect for Growing Families", filter: { mode: "rent" as ListingMode, type: "House", query: "" } },
  { label: "Luxury townhouses available – Premium Living", filter: { mode: "sale" as ListingMode, type: "Townhouse", query: "" } },
  { label: "Apartments with 3+ bedrooms – Spacious & Comfortable", filter: { mode: "rent" as ListingMode, type: "All", beds: 3 } },
  { label: "Pet-friendly apartments – Your Furry Friends Welcome", filter: { mode: "rent" as ListingMode, petFriendly: true } },
  { label: "Affordable rentals – Great Value Homes under $2,000", filter: { mode: "rent" as ListingMode, maxPrice: 2000 } },
  { label: "Stylish lofts for lease – Designed for Modern Life", filter: { mode: "rent" as ListingMode, type: "Loft", query: "" } },
  { label: "Featured homes for sale – Fresh Opportunities", filter: { mode: "sale" as ListingMode, type: "All", query: "" } },
];

export const NEIGHBORHOOD_STATS = [
  { value: "94%", label: "Resident Satisfaction" },
  { value: "500+", label: "Community Events" },
  { value: "A+", label: "Top Schools" },
  { value: "24/7", label: "Safe & Secure" },
];

export const NEIGHBORHOOD_FEATURES = [
  {
    id: "affordable",
    title: "Affordable Housing",
    description:
      "Access quality homes at transparent prices across Brookhaven's diverse neighborhoods. From modern studios to spacious family houses, find your fit without breaking the bank.",
    icon: "Home" as const,
  },
  {
    id: "schools",
    title: "Top-Rated Schools",
    description:
      "Brookhaven's top-rated schools provide attentive educators and strong academic programs. Your children thrive in a supportive environment built for curiosity and growth.",
    icon: "GraduationCap" as const,
  },
  {
    id: "community",
    title: "Strong Community",
    description:
      "Connect with neighbors through weekend markets, park concerts, and community initiatives. Real neighborhood warmth matters here, creating an inviting place to call home.",
    icon: "Users" as const,
  },
];
