export const client = {
  // Business Details
  name: "Verde Landscapes Ltd",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Eastbourne.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07730 011342",
  email: "",
  website: "",

  // Location
  address: "Eastbourne",
  city: "Eastbourne",
  county: "",
  postcode: "",
  basedIn: "Eastbourne",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "8",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Mark Parker", rating: 5, text: "We have just completed a significant restoration of a Grade II listed stone house in Kent that saw a transformation of a derelict property to a modern home while restoring the incredible architecture and history of a c.350 year old house. …  ", date: "7 years ago" },
    { name: "Mark Lane", rating: 5, text: "It is really refreshing to find a landscaping company who has year's of experience, a very keen eye for detail, who is communicative, professional and friendly. When I first spoke with Verde there was a synergy of work ethic and design …  ", date: "7 years ago" },
    { name: "Kevin Ellis", rating: 5, text: "We appointed Verde Landscapes to fill in an old swimming pool and re-landscape the garden. We had a vague idea of what we wanted but with their expert help and experience we refined our thoughts into what is now our fantastic garden. They …  ", date: "7 years ago" },
    { name: "Steven Leung", rating: 5, text: "Wanting our garden landscaped to suit the needs for our young family to enjoy, Ash interpreted our design and provided a detailed breakdown for the cost associated with the scope of works. …  ", date: "8 years ago" },
    { name: "Jo Newall", rating: 5, text: "Verde have just completed an 8-week re-design of our back, side, front gardens and drive-way.    If only all trades people worked to the standards of Verde life would be so much easier.    Despite having a long journey they arrived …  ", date: "7 years ago" },
    { name: "Steve B", rating: 5, text: "Verde Lanscapes are a company I'd highly recomend anytime . If your looking for a stunning professional job then look no further . They have done superb landscaping for us in our back garden. They were extremely polite and tidy and our …  ", date: "9 years ago" },
    { name: "Sureta Chana", rating: 5, text: "I would recommend this company unreservedly for Astra turf. They are Professional, efficient and provide a quality product. The workmen are polite and highly skilled. I am thrilled with my new green lawn. It is the best thing I have done to …  ", date: "8 years ago" },
    { name: "Becky Haynes", rating: 5, text: "I was incredibly impressed with the service from start to finish - professional & of the highest standard possible. I would highly recommend. ", date: "9 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Verde Landscapes Ltd | Landscaper in Eastbourne",
    description: "Professional landscaper in Eastbourne. 5.0-star rated on Google. Call for a free quote.",
  },
};
