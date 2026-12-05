export type ServiceItem = {
  name: string
  price: string
  note?: string
}

export type ServiceCategory = {
  id: string
  title: string
  shortLabel: string
  blurb: string
  icon: 'scissors' | 'droplet' | 'sparkles' | 'leaf' | 'wind' | 'smile' | 'gem' | 'waves'
  items: ServiceItem[]
}

export type GroomingPackage = {
  id: string
  title: string
  items: ServiceItem[]
  total: string
  offer: string
}

export const cutAndStyling: ServiceCategory = {
  id: 'cut-styling',
  title: 'Cut & Styling',
  shortLabel: 'Cut',
  blurb: 'Haircuts, shaves, beard work, and finishing.',
  icon: 'scissors',
  items: [
    { name: 'Hair Cut — Regular', price: '200 BDT' },
    { name: 'Hair Cut — Stylish', price: '250 BDT' },
    { name: 'Hair Cut — Stylish & Long', price: '300–550 BDT' },
    { name: 'Hair Cut — Home Service', price: '700 BDT' },
    { name: 'Foam Shave — Regular', price: '150 BDT' },
    { name: 'Gel Shave — Regular', price: '200 BDT' },
    { name: 'Beard Trimming', price: '150 BDT' },
    { name: 'Beard Trimming — Stylish', price: '200 BDT' },
    { name: 'Head Shaving', price: '200 BDT' },
    { name: 'Shampoo Wash', price: '100 BDT' },
    { name: 'Shampoo & Conditioner Wash', price: '150 BDT' },
    { name: 'Hair Setting', price: '200 BDT' },
    { name: 'Head & Neck Massage — Regular', price: '250 BDT' },
    { name: 'Hair Tonic Massage (10 min)', price: '300 BDT' },
    { name: 'Hair Ironing', price: '500 BDT' },
    { name: 'Hair Straightening', price: '1500–4000 BDT' },
    { name: 'Hair Rebonding', price: '2000–6000 BDT' },
  ],
}

export const colorUpBlack: ServiceCategory = {
  id: 'color-up-black',
  title: 'Color Up — Black',
  shortLabel: 'Black color',
  blurb: 'Classic black shades for hair, beard, and moustache.',
  icon: 'droplet',
  items: [
    { name: 'Godrej', price: '400 BDT' },
    { name: 'Black Speed', price: '500 BDT' },
    { name: 'High Speed Hair Color', price: '600 BDT' },
    { name: 'Mark Color', price: '700 BDT' },
    { name: 'Original Color', price: '700 BDT' },
    { name: 'Revlon Hair Color', price: '1100 BDT' },
    { name: 'Bigen Hair Color', price: '1100 BDT' },
    { name: 'Beard Dye — Regular', price: '300 BDT' },
    { name: 'Beard Dye — Ammonia Free', price: '400 BDT' },
    { name: 'Side Bumps Color', price: '200 BDT' },
    { name: 'Moustache Dye', price: '150 BDT' },
    { name: 'Color Apply + Shampoo Wash', price: '300 BDT' },
  ],
}

export const professionalColor: ServiceCategory = {
  id: 'professional-color',
  title: 'Professional Color',
  shortLabel: 'Pro color',
  blurb: 'Premium brands, highlights, silver, and fashion tones.',
  icon: 'sparkles',
  items: [
    { name: 'Black Shine Professional Hair Color', price: '500 BDT' },
    { name: 'Bigen Hair Color — Ammonia Free', price: '1300 BDT' },
    { name: "L'Oréal Paris Professional Hair Color", price: '1800 BDT' },
    { name: 'Highlight — Per Stick', price: '200–600 BDT' },
    {
      name: 'Silver Shade (Silver, Platinum, Silver Grey)',
      price: '4000–8000 BDT',
    },
    {
      name: "Fashion Color (Keune / L'Oréal / Echosline)",
      price: '3000–12000 BDT',
    },
  ],
}

export const hairTreatments: ServiceCategory = {
  id: 'hair-treatments',
  title: 'Hair Treatments',
  shortLabel: 'Treatment',
  blurb: 'Oil, keratin, spa, and repair for stronger hair.',
  icon: 'leaf',
  items: [
    { name: 'Hot Oil Treatment', price: '350 BDT' },
    {
      name: 'Hot Oil Treatment with Vitamin E + Herbal Pack',
      price: '500 BDT',
    },
    {
      name: 'Argan Oil Treatment — Dandruff & Damage Control',
      price: '500 BDT',
    },
    {
      name: 'Keratin Treatment — Moisturizing & Smooth',
      price: '500 BDT',
    },
    {
      name: 'Deep Conditioning — Damaged Hair',
      price: '500 BDT',
    },
    { name: 'Milk Protein Treatment — Dry Hair', price: '800 BDT' },
    {
      name: "L'Oréal Hair Spa — Hair Loss & Dandruff Control",
      price: '1200 BDT',
    },
    {
      name: "L'Oréal Aminexil — Anti Hair Fall & Regrowth",
      price: '2500 BDT',
    },
  ],
}

export const hairTexture: ServiceCategory = {
  id: 'hair-texture',
  title: 'Hair Texture Service',
  shortLabel: 'Texture',
  blurb: 'Ironing, smoothing, straightening, and botox.',
  icon: 'wind',
  items: [
    { name: 'Hair Ironing', price: '500 BDT' },
    { name: 'Hair Smoothing', price: '800–1200 BDT' },
    {
      name: 'Hair Straightening',
      price: '2000–8000 BDT',
      note: 'Depends on hair length',
    },
    { name: 'Botox Hair Treatment', price: '1000–3000 BDT' },
  ],
}

export const facialAndSkin: ServiceCategory = {
  id: 'facial-skin',
  title: 'Facial & Skin Care',
  shortLabel: 'Facial',
  blurb: 'Face wash to whitening — clear skin, clean finish.',
  icon: 'smile',
  items: [
    { name: 'Face Wash (Massage & Scrub) — Regular', price: '150 BDT' },
    { name: 'Face Wash (Massage & Scrub) — Premium', price: '300 BDT' },
    {
      name: 'Fruits Facial (All Skin Types)',
      price: '800 BDT',
      note: 'Including neck — 1100 BDT',
    },
    {
      name: 'Charcoal Facial (All Skin Types)',
      price: '1000 BDT',
      note: 'Including neck — 1300 BDT',
    },
    {
      name: 'Gold Facial (All Skin Types)',
      price: '1200 BDT',
      note: 'Including neck — 1500 BDT',
    },
    {
      name: 'Pearl Facial (All Skin Types)',
      price: '1200 BDT',
      note: 'Including neck — 1500 BDT',
    },
    {
      name: 'Diamond Facial (All Skin Types)',
      price: '1200 BDT',
      note: 'Including neck — 1500 BDT',
    },
    {
      name: 'Whitening Facial (All Skin Types)',
      price: '1800 BDT',
      note: 'Including neck available',
    },
  ],
}

export const fairPolish: ServiceCategory = {
  id: 'fair-polish',
  title: 'Fair Polish',
  shortLabel: 'Polish',
  blurb: 'Face and neck polish for an even, fresh look.',
  icon: 'gem',
  items: [
    { name: 'Face', price: '500 BDT' },
    { name: 'Neck', price: '350 BDT' },
  ],
}

export const hydraFacial: ServiceCategory = {
  id: 'hydra-facial',
  title: 'Hydra Facial Treatment',
  shortLabel: 'Hydra',
  blurb: 'Deep hydration facials for glow and clarity.',
  icon: 'waves',
  items: [
    { name: 'Hydra Glow Facial Treatment', price: '3000 BDT' },
    { name: 'Hydra Ultra Facial Treatment', price: '4500 BDT' },
  ],
}

export const serviceCategories: ServiceCategory[] = [
  cutAndStyling,
  colorUpBlack,
  professionalColor,
  hairTreatments,
  hairTexture,
  facialAndSkin,
  fairPolish,
  hydraFacial,
]

export const groomingPackages: GroomingPackage[] = [
  {
    id: 'package-1',
    title: 'Grooming Package 1',
    items: [
      { name: 'Haircut & Setting with Shampoo', price: '300 BDT' },
      { name: 'Shave / Beard Cutting', price: '150 BDT' },
      { name: 'Hair Treatment', price: '500 BDT' },
      { name: 'Facial Treatment', price: '800 BDT' },
      { name: 'Head & Body Massage (10 min)', price: '200 BDT' },
    ],
    total: '1950 BDT',
    offer: '1700 BDT',
  },
  {
    id: 'package-2',
    title: 'Grooming Package 2',
    items: [
      { name: 'Haircut & Setting', price: '300 BDT' },
      { name: 'Shave', price: '150 BDT' },
      { name: 'Hair Treatment', price: '500 BDT' },
      { name: 'Diamond Facial Treatment', price: '1200 BDT' },
      { name: 'Head & Body Massage (8 min)', price: '200 BDT' },
    ],
    total: '2350 BDT',
    offer: '2000 BDT',
  },
  {
    id: 'package-3',
    title: 'Grooming Package 3',
    items: [
      { name: 'Haircut & Setting', price: '300 BDT' },
      { name: 'Shave', price: '150 BDT' },
      { name: 'Hair Treatment', price: '800 BDT' },
      { name: 'Hair Color Shining', price: '800 BDT' },
      { name: 'Whitening Facial Treatment', price: '1800 BDT' },
      { name: 'Head & Body Massage (8 min)', price: '200 BDT' },
    ],
    total: '4050 BDT',
    offer: '3550 BDT',
  },
]

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Shop', href: '#shop' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export type FeaturedService = {
  title: string
  description: string
  image: string
  categoryId: string
}

export const featuredServices: FeaturedService[] = [
  {
    title: 'Haircut & Styling',
    description: 'Modern cuts, classic styles, perfectly tailored for you.',
    image: '/images/service-haircut.webp',
    categoryId: 'cut-styling',
  },
  {
    title: 'Beard Grooming',
    description: 'Shape, trim and style your beard with expert care.',
    image: '/images/service-beard.webp',
    categoryId: 'cut-styling',
  },
  {
    title: 'Shave & Facial',
    description: 'Smooth shave and refreshing facial treatments.',
    image: '/images/service-shave.webp',
    categoryId: 'cut-styling',
  },
  {
    title: 'Hair Treatment',
    description: 'Healthy hair, stronger you. Includes scalp treatment & more.',
    image: '/images/service-treatment.webp',
    categoryId: 'hair-treatments',
  },
  {
    title: 'Skin Care',
    description: 'Clean, refreshed and glowing skin with professional care.',
    image: '/images/service-skin.webp',
    categoryId: 'facial-skin',
  },
  {
    title: 'Color & Highlights',
    description: 'Add a new dimension to your style.',
    image: '/images/service-color.webp',
    categoryId: 'professional-color',
  },
  {
    title: 'Hair Texture',
    description: 'Ironing, smoothing and straightening for a sleek finish.',
    image: '/images/service-texture.webp',
    categoryId: 'hair-texture',
  },
  {
    title: 'Head & Body Massage',
    description: 'Relax your mind, release the tension.',
    image: '/images/service-massage.webp',
    categoryId: 'cut-styling',
  },
]

export type Testimonial = {
  name: string
  service: string
  quote: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    name: 'Tanvir Ahmed',
    service: 'Stylish Haircut & Beard Trim',
    quote:
      'Best fade I have had in Dhaka. The barber actually listened to what I wanted and the place is spotless. My regular spot now.',
    rating: 5,
  },
  {
    name: 'Rafiul Islam',
    service: 'Gold Facial',
    quote:
      'Came in after a long week and walked out feeling brand new. Friendly staff, premium products and zero waiting time with a booking.',
    rating: 5,
  },
  {
    name: 'Sakib Hasan',
    service: 'Grooming Package 2',
    quote:
      'The package is great value — haircut, shave, treatment and a relaxing massage. Professional service from start to finish.',
    rating: 5,
  },
]

export const contactInfo = {
  addressLines: [
    'Shop #1, House #11, Road #12,',
    'Gudaraghat, Badda, Dhaka-1212',
  ],
  mapsUrl: 'https://maps.app.goo.gl/MKEAnH6mfnbgzhnD8',
  phone: '+880 1708-833144',
  /** Used for Book an Appointment (Hero) */
  appointmentPhone: '01351157825',
  /** Digits only, country code included — used for wa.me order links */
  whatsapp: '8801708833144',
  phoneHours: '(10:00 AM – 10:00 PM)',
  days: 'Mon – Sun',
  hours: '10:00 AM – 10:00 PM',
  socials: {
    facebook: 'https://www.facebook.com/share/1F7wpKpeSY/',
    instagram: '#',
    youtube: '#',
  },
}

export type GalleryImage = {
  src: string
  alt: string
  title: string
  tag: string
}

export const galleryImages: GalleryImage[] = [
  { src: '/images/about-interior.webp', alt: 'Perfect Salon interior with barber chairs', title: 'Main Floor', tag: 'Interior' },
  { src: '/images/gallery-2.webp', alt: 'Row of styling stations', title: 'Styling Stations', tag: 'Interior' },
  { src: '/images/gallery-3.webp', alt: 'Classic leather barber chairs', title: 'Classic Barber Chairs', tag: 'Interior' },
  { src: '/images/gallery-4.webp', alt: 'Barber working on a client', title: 'Precision Cuts', tag: 'At Work' },
  { src: '/images/service-haircut.webp', alt: 'Fade haircut in progress', title: 'Fade & Taper', tag: 'Haircut' },
  { src: '/images/service-beard.webp', alt: 'Beard trimming with scissors', title: 'Beard Detailing', tag: 'Beard' },
  { src: '/images/service-color.webp', alt: 'Hair color and styling', title: 'Color Work', tag: 'Color' },
  { src: '/images/service-shave.webp', alt: 'Classic shave', title: 'Classic Shave', tag: 'Shave' },
  { src: '/images/service-texture.webp', alt: 'Barber finishing a hairstyle', title: 'Styling Finish', tag: 'Styling' },
  { src: '/images/service-skin.webp', alt: 'Client relaxing during a facial', title: 'Facial Care', tag: 'Skin Care' },
  { src: '/images/gallery-5.webp', alt: 'Grooming tools and products', title: 'Grooming Kit', tag: 'Tools' },
  { src: '/images/gallery-6.webp', alt: 'Shaving brush and barber pole', title: 'Shaving Essentials', tag: 'Tools' },
]
