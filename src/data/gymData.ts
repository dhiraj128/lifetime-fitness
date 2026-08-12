export interface GymService {
  id: string;
  name: string;
  category: "classes" | "training" | "wellness" | "specialized";
  description: string;
  shortDescription: string;
  image: string;
}

export interface ReviewItem {
  id: string;
  text: string;
  rating: number;
  source: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export const BUSINESS_INFO = {
  name: "Lifetime Fitness Gym",
  tagline: "The Luxury Fitness Studio",
  rating: "4.9",
  reviewsCount: "246+",
  primaryPhone: "9999940022",
  primaryPhoneFormatted: "099999 40022",
  secondaryPhone: "9122516058",
  addressShort: "Chakkar Chowk, Muzaffarpur, Bihar 842001",
  addressFull: "Chakkar Chowk, Pokhraira, Muzaffarpur, Bihar 842001",
  addressDetailed: "Kanhai Bhawan, 2nd Floor, opposite Mayank TVS, Chakkar Chowk, Muzaffarpur, Bihar 842001",
  closingInfo: "Open · Closes 9 PM",
  whatsappBaseNumber: "919999940022",
  instagramHandle: "@lifetimefitnessgym2019",
  instagramUrl: "https://www.instagram.com/lifetimefitnessgym2019/",
  facebookUrl: "https://www.facebook.com/absworl7/",
  googleMapsUrl: "https://maps.google.com/?q=Lifetime+Fitness+Gym+Chakkar+Chowk+Muzaffarpur",
};

// Reusable WhatsApp URL Builders
export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappBaseNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(): string {
  return createWhatsAppUrl("Hi Lifetime Fitness Gym, I would like to know more about membership.");
}

export function getMembershipWhatsAppUrl(): string {
  return createWhatsAppUrl("Hi Lifetime Fitness Gym, I would like to know about your current membership plans and pricing.");
}

export function getPersonalTrainingWhatsAppUrl(): string {
  return createWhatsAppUrl("Hi Lifetime Fitness Gym, I am interested in personal training. Please share the details.");
}

export function getClassWhatsAppUrl(className: string): string {
  return createWhatsAppUrl(`Hi Lifetime Fitness Gym, I would like to know more about ${className}.`);
}

export function getFatLossWhatsAppUrl(): string {
  return createWhatsAppUrl("Hi Lifetime Fitness Gym, I am interested in the fat loss programme. Please share the details.");
}

export function getWellnessWhatsAppUrl(): string {
  return createWhatsAppUrl("Hi Lifetime Fitness Gym, I would like to know more about the sauna and steam bath facilities.");
}

// Exactly 16 verified services
export const SERVICES: GymService[] = [
  {
    id: "hiit",
    name: "HIIT Exercise Classes",
    category: "classes",
    description: "High-intensity interval training designed to challenge your conditioning, burn calories, and keep your workouts dynamic and high energy.",
    shortDescription: "High-intensity training designed to challenge your conditioning and keep your workouts dynamic.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "aerobics",
    name: "Aerobics",
    category: "classes",
    description: "Rhythmic aerobic workouts designed to improve cardiovascular fitness, endurance, and overall physical agility in a group setting.",
    shortDescription: "Rhythmic cardiovascular exercise sessions aimed at stamina and whole-body agility.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kickboxing",
    name: "Kickboxing",
    category: "classes",
    description: "Empowering kickboxing training sessions combining striking techniques, core engagement, and full-body conditioning.",
    shortDescription: "Energetic martial arts-inspired workouts that build power, speed, and focus.",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "crossfit",
    name: "CrossFit",
    category: "classes",
    description: "Functional fitness movements executed at high intensity to build strength, mobility, stamina, and mental toughness.",
    shortDescription: "High-intensity functional movements designed to build comprehensive physical fitness.",
    image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "zumba",
    name: "Zumba",
    category: "classes",
    description: "Dance-inspired fitness sessions featuring lively music and rhythmic moves designed to make movement energetic and enjoyable.",
    shortDescription: "Dance-inspired fitness sessions designed to make movement energetic and enjoyable.",
    image: "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dance-fitness",
    name: "Dance Fitness Classes",
    category: "classes",
    description: "Fun, choreograph-driven fitness classes designed to burn calories while improving rhythm, flexibility, and mood.",
    shortDescription: "Dynamic choreography and movement tailored for whole-body fitness and fun.",
    image: "https://images.unsplash.com/photo-1508215885820-4585e56135c8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "personal-training",
    name: "Personal Training",
    category: "training",
    description: "Get focused, one-on-one support from knowledgeable trainers with a tailored training experience built around your individual fitness goals.",
    shortDescription: "Focused support from knowledgeable trainers with training built around your goals.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "yoga",
    name: "Yoga Classes",
    category: "classes",
    description: "Mindful yoga sessions focusing on flexibility, balance, core stability, breathwork, and mental clarity.",
    shortDescription: "Mindful movement and breathwork designed to enhance balance, mobility, and calm.",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "weight-training",
    name: "Weight Training",
    category: "training",
    description: "Train with modern equipment in a clean and motivating environment designed to help you build muscle, strength, and consistency.",
    shortDescription: "Train with modern equipment in a clean and motivating environment to build strength.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pilates",
    name: "Pilates",
    category: "classes",
    description: "Core-focused control workouts engineered to improve posture, muscle tone, spinal alignment, and flexibility.",
    shortDescription: "Targeted core and postural exercises that develop strength, control, and precision.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "nutrition-consulting",
    name: "Nutrition Consulting",
    category: "wellness",
    description: "Nutrition-focused guidance available at the fitness studio to complement your physical training and support healthy habits.",
    shortDescription: "Nutrition-focused guidance available at the fitness studio to complement training.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cycling",
    name: "Cycling",
    category: "classes",
    description: "High-energy indoor spin sessions that build leg strength, boost cardiovascular endurance, and burn calories.",
    shortDescription: "High-energy indoor cycling sessions designed for cardiovascular endurance.",
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fat-loss",
    name: "Fat Loss Programme",
    category: "specialized",
    description: "Structured fitness support and guidance for individuals working specifically toward sustainable fat-loss and body composition goals.",
    shortDescription: "Structured fitness support for people working toward fat-loss goals.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sauna",
    name: "Sauna",
    category: "wellness",
    description: "Relaxation and wellness facility designed for post-workout muscle recovery, stress relief, and detoxifying comfort.",
    shortDescription: "Relaxation and wellness facility for post-workout recovery.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "steam-bath",
    name: "Steam Bath",
    category: "wellness",
    description: "A dedicated steam-bath experience helping soothe sore muscles, rejuvenate skin, and enhance overall physical relaxation.",
    shortDescription: "A dedicated steam-bath experience for deep physical relaxation.",
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "online-classes",
    name: "Online Classes",
    category: "classes",
    description: "Flexible virtual fitness options that extend beyond the physical studio, allowing you to stay consistent wherever you are.",
    shortDescription: "Fitness options that extend beyond the physical studio for total flexibility.",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80",
  },
];

// Verified Review Excerpts (Only official quotes provided)
export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    text: "Great gym, clean equipment, friendly staff, and a motivating atmosphere.",
    rating: 5,
    source: "Google Review",
  },
  {
    id: "rev-2",
    text: "A great place with a great environment to work out in.",
    rating: 5,
    source: "Google Review",
  },
  {
    id: "rev-3",
    text: "Convenient location, easy parking and world-class facilities.",
    rating: 5,
    source: "Google Review",
  },
];

// Why Lifetime Features
export const FEATURES = [
  {
    number: "01",
    title: "MODERN EQUIPMENT",
    description: "Well-maintained and modern equipment designed to support a wide range of workouts.",
  },
  {
    number: "02",
    title: "EXPERT GUIDANCE",
    description: "Knowledgeable and supportive trainers who help members stay motivated and train effectively.",
  },
  {
    number: "03",
    title: "LUXURY ENVIRONMENT",
    description: "A clean, premium and motivating fitness atmosphere.",
  },
  {
    number: "04",
    title: "COMPLETE FITNESS",
    description: "Training, classes, wellness and nutrition options in one fitness destination.",
  },
];

// Gallery Images
export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Luxury Training Floor",
    category: "Training Area",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "gal-2",
    title: "Modern Weight Training",
    category: "Strength Equipment",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "gal-3",
    title: "Cardio & Endurance Zone",
    category: "Cardio",
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "gal-4",
    title: "Personal Training Session",
    category: "Personal Training",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "gal-5",
    title: "Group Fitness Studio",
    category: "Classes",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "gal-6",
    title: "Sauna & Steam Bath Recovery",
    category: "Wellness",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  },
];
