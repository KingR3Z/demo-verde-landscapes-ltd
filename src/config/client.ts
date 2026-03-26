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
    { name: "Mark Lane", rating: 5, text: "It is really refreshing to find a landscaping company who has year's of experience, a very keen eye for detail, who is communicative, professional and friendly. When I first spoke with Verde there was a synergy of work ethic and design outcomes. It felt like I had known them for a very long time. Throughout the process they were responsive to my garden design, great at coming up with solutions and possible alternatives, and had a great outlook especially when it came to dealing with the client. The craftsmanship of their work is very high end, and I would recommend them to anyone within the industry. More importantly, I have made new friends, and I know the friendship and excitement for new designs and new ways of landscaping will grow in the future. Thank you Verde.", date: "7 years ago" },
    { name: "Mark Parker", rating: 5, text: "We have just completed a significant restoration of a Grade II listed stone house in Kent that saw a transformation of a derelict property to a modern home while restoring the incredible architecture and history of a c.350 year old house.  We had our garden designed by multi award winning garden designer Andy Sturgeon and we appointed Verde Landscapes to do the landscaping and planting.  Verde did an outstanding job of turning Andy’s design into reality which entailed significant hard landscaping in stone and drystone walling, complemented by an incredible planting scheme.  Verde had a real eye for the detail and the quality of the workmanship is outstanding and Ash, Ollie and the team worked very closely with my wife and I to ensure we were delighted at all stages.  In summary, I would recommend Verde Landscapes without question and I look forward to working with them again.  Mark & Denise Parker.", date: "7 years ago" },
    { name: "Kevin Ellis", rating: 5, text: "We appointed Verde Landscapes to fill in an old swimming pool and re-landscape the garden. We had a vague idea of what we wanted but with their expert help and experience we refined our thoughts into what is now our fantastic garden. They provided expert help in major structural work, design, paving, wall building and planting. The team was attentive at all times, and amazingly responsive to thoughts/ideas/queries throughout the project. Through Verde we gained access to experts in artificial grass, and garden lighting, all adding to the superb result. The whole team were polite, and approachable. The project extended for several months but the team worked with little disruption to our day-to-day lives during this period. Nothing was too much trouble for them, and the work was completed within a prior agreed budget. I would strongly recommend Verde to anyone considering making changes to their garden!", date: "7 years ago" },
    { name: "Jo Newall", rating: 5, text: "Verde have just completed an 8-week re-design of our back, side, front gardens and drive-way.    If only all trades people worked to the standards of Verde life would be so much easier.    Despite having a long journey they arrived punctually every morning.   Verde staff and the specialists who they brought in, were absolutely brilliant in their commitment, skills, attitude and general willingness to go the extra mile to think up creative solutions to the inevitable difficulties that a project of this size and particular nature throws up.    I am a wheelchair user and my husband is severely visually impaired, something which Verde staff were very mindful of during the work, going for example, out of their way without us needing to ask to ensure we always had safe path in and out when the front inevitably got \"a bit chaotic\".    The end result (both hard and soft landscaping) far exceeds what we could have imagined from the plans.    The changes are so significant it feels like we have moved house, our outside space is so different, it is now unrecognisable.   Going forward, Verde's exceptional commitment to \"after care\" gives us confidence that they will ensure the garden develops as it should going forward.", date: "7 years ago" },
    { name: "Steven Leung", rating: 5, text: "Wanting our garden landscaped to suit the needs for our young family to enjoy, Ash interpreted our design and provided a detailed breakdown for the cost associated with the scope of works.  While this was amended during the project, Ash was very good at communicating ideas and costings, as well as calling to ensure that we were happy with the progress of the job over the course of the two weeks.  As for the work, Don and Ashley did a superb job working diligently and steadily.  We couldn't be any happier. Even post completion we had a few queries and Ash was happy to provide us with information regarding aftercare.  Our neighbours were very impressed with the work carried out which is testament to Verde Landscapes Ltd.", date: "8 years ago", badge: "Local Guide" },
    { name: "Sureta Chana", rating: 5, text: "I would recommend this company unreservedly for Astra turf. They are Professional, efficient and provide a quality product. The workmen are polite and highly skilled. I am thrilled with my new green lawn. It is the best thing I have done to enhance my garden which looks spectacular. Astro turf is a great idea for a natural looking lawn. It needs no maintenance and looks wonderful all year. Worth every penny.", date: "8 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Verde Landscapes Ltd | Landscaper in Eastbourne",
    description: "Professional landscaper in Eastbourne. 5.0-star rated on Google. Call for a free quote.",
  },
};
