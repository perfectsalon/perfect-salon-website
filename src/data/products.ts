export type Product = {
  id: string
  name: string
  description: string
  price: string
  /** Net content, e.g. "75 g" or "250 ml" */
  size: string
  category: string
  image: string
}

export const products: Product[] = [
  {
    id: 'beard-oil',
    name: 'Beard Nourishing Oil',
    description: 'Softens beard hair and keeps skin underneath healthy.',
    price: '450 BDT',
    size: '30 ml',
    category: 'Beard',
    image: '/images/products/product-beard-oil.webp',
  },
  {
    id: 'styling-gel',
    name: 'Strong Hold Styling Gel',
    description: 'All-day hold with a clean finish — no flaking.',
    price: '350 BDT',
    size: '150 g',
    category: 'Styling',
    image: '/images/products/product-styling-gel.webp',
  },
  {
    id: 'hair-wax',
    name: 'Matte Finish Hair Wax',
    description: 'Natural look with flexible control for everyday styles.',
    price: '380 BDT',
    size: '75 g',
    category: 'Styling',
    image: '/images/products/product-hair-wax.webp',
  },
  {
    id: 'shampoo',
    name: 'Daily Care Shampoo',
    description: 'Gentle cleanse that keeps hair fresh without dryness.',
    price: '550 BDT',
    size: '250 ml',
    category: 'Hair Care',
    image: '/images/products/product-shampoo.webp',
  },
  {
    id: 'hair-tonic',
    name: 'Scalp Refresh Tonic',
    description: 'Cooling tonic for a clean scalp and lighter feel.',
    price: '400 BDT',
    size: '100 ml',
    category: 'Hair Care',
    image: '/images/products/product-hair-tonic.webp',
  },
  {
    id: 'hair-serum',
    name: 'Shine Repair Serum',
    description: 'Adds shine and smoothness after heat styling.',
    price: '600 BDT',
    size: '50 ml',
    category: 'Hair Care',
    image: '/images/products/product-hair-serum.webp',
  },
  {
    id: 'face-wash',
    name: "Men's Charcoal Face Wash",
    description: 'Deep clean for oily skin — stylist recommended.',
    price: '500 BDT',
    size: '100 g',
    category: 'Skin',
    image: '/images/products/product-face-wash.webp',
  },
  {
    id: 'aftershave',
    name: 'Aftershave Comfort Lotion',
    description: 'Soothes skin after a close shave or beard trim.',
    price: '420 BDT',
    size: '100 ml',
    category: 'Shave',
    image: '/images/products/product-aftershave.webp',
  },
]

export function buildWhatsAppOrderUrl(phoneDigits: string, product: Product) {
  const text = [
    `Hi Perfect Salon! I'd like to order:`,
    ``,
    `Product: ${product.name}`,
    `Size: ${product.size}`,
    `Price: ${product.price}`,
    ``,
    `Please confirm availability. Thank you!`,
  ].join('\n')

  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(text)}`
}
