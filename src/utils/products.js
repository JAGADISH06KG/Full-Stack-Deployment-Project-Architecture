/**
 * Product catalog data.
 * In a real app this would come from an API / CMS.
 * Kept local to demonstrate data layer separation.
 */

export const CATEGORIES = [
  { id: 'all',         label: 'All Products' },
  { id: 'hand-tools',  label: 'Hand Tools' },
  { id: 'power-tools', label: 'Power Tools' },
  { id: 'measuring',   label: 'Measuring' },
  { id: 'workspace',   label: 'Workspace' },
  { id: 'finishing',   label: 'Finishing' },
]

export const PRODUCTS = [
  {
    id: 'p001',
    name: 'Forged Bench Chisel Set',
    category: 'hand-tools',
    price: 89,
    originalPrice: 120,
    rating: 4.8,
    reviewCount: 214,
    inStock: true,
    badge: 'Best Seller',
    description:
      'Six chisels forged from A2 tool steel with hand-fitted hornbeam handles. The bevelled geometry holds an edge through hard maple and oak without needing resharpening between sessions. Each chisel is individually tested at the forge before shipping.',
    specs: {
      Material: 'A2 Tool Steel',
      Handle: 'Hornbeam',
      Sizes: '3mm, 6mm, 12mm, 19mm, 25mm, 38mm',
      Hardness: '60–62 HRC',
      Weight: '1.4 kg set',
    },
    images: [
      'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
  },
  {
    id: 'p002',
    name: 'Marking Gauge — Dual Wheel',
    category: 'measuring',
    price: 54,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 98,
    inStock: true,
    badge: 'Staff Pick',
    description:
      'Precision dual-wheel marking gauge with a micro-adjust thumbscrew. The fence locks parallel to within 0.02mm over 300mm. Carbide-tipped wheels score clean lines across end grain without tearing fibres.',
    specs: {
      Body: 'Solid Brass + Rosewood',
      Wheels: 'Carbide-tipped, 12mm dia.',
      Range: '0–200mm',
      Adjustment: 'Micro-adjust (0.5mm/turn)',
      Weight: '310g',
    },
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    ],
  },
  {
    id: 'p003',
    name: 'Variable-Speed Belt Sander',
    category: 'power-tools',
    price: 199,
    originalPrice: 249,
    rating: 4.6,
    reviewCount: 176,
    inStock: true,
    badge: 'Sale',
    description:
      'Compact 75×533mm belt sander with a soft-start motor and variable speed dial. The dust bag captures over 90% of fine particles. The tilting table locks at 0°, 45°, and 90° for consistent edge work.',
    specs: {
      Motor: '900W, soft-start',
      Belt: '75 × 533mm',
      Speed: '150–400m/min variable',
      Table: '0° / 45° / 90° tilt lock',
      Weight: '5.2 kg',
    },
    images: [
      'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&q=80',
    ],
  },
  {
    id: 'p004',
    name: 'Moxon Twin-Screw Vise Kit',
    category: 'workspace',
    price: 78,
    originalPrice: null,
    rating: 4.7,
    reviewCount: 63,
    inStock: true,
    badge: null,
    description:
      'Hardware kit for building a Moxon-style face vise. Includes two 19mm acme-thread screws, wing-nut handles, threaded inserts, and full assembly plans. Sized for a vise jaw up to 800mm wide.',
    specs: {
      Screws: '19mm Acme thread, 300mm travel',
      'Jaw width': 'Up to 800mm',
      Hardware: 'Case-hardened steel',
      Included: '2× screws, handles, inserts, plans',
      Weight: '2.1 kg',
    },
    images: [
      'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=800&q=80',
    ],
  },
  {
    id: 'p005',
    name: 'Japanese Pull-Saw 240mm',
    category: 'hand-tools',
    price: 48,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 307,
    inStock: true,
    badge: 'Best Seller',
    description:
      'Impulse-hardened 240mm rip/crosscut pull-saw with a replaceable blade. The thin kerf (0.5mm) and fleam-filed teeth leave a surface that rarely needs planing. The pistol-grip handle is wrapped in anti-slip TPR.',
    specs: {
      Blade: '240mm, 0.5mm kerf',
      Teeth: '14 TPI impulse-hardened',
      Handle: 'TPR-wrapped pistol grip',
      'Blade type': 'Replaceable',
      Weight: '275g',
    },
    images: [
      'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=800&q=80',
    ],
  },
  {
    id: 'p006',
    name: 'Waterstones Starter Set',
    category: 'finishing',
    price: 65,
    originalPrice: 80,
    rating: 4.7,
    reviewCount: 145,
    inStock: false,
    badge: 'Low Stock',
    description:
      'Three-stone progression: 400, 1000, and 6000 grit. The splash-and-go ceramic stones flatten fast and stay flat longer than traditional waterstones. Includes a nagura conditioning stone and non-slip rubber base.',
    specs: {
      Grits: '400 / 1000 / 6000',
      Size: '210 × 70 × 25mm each',
      Material: 'Ceramic composite',
      'Flattening': 'Nagura included',
      Weight: '2.8 kg set',
    },
    images: [
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
    ],
  },
  {
    id: 'p007',
    name: 'Combination Square 300mm',
    category: 'measuring',
    price: 42,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 189,
    inStock: true,
    badge: null,
    description:
      'Cast-iron head combination square with a hardened steel rule graduated to 0.5mm. The built-in level vial and scribe are set in the head rather than added on. Tests for both 90° and 45° without removing or flipping.',
    specs: {
      Rule: '300mm hardened steel',
      Head: 'Cast iron, ground flat',
      Graduation: '0.5mm both faces',
      'Level vial': 'Integrated',
      Weight: '480g',
    },
    images: [
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    ],
  },
  {
    id: 'p008',
    name: 'Danish Oil — Dark Walnut 1L',
    category: 'finishing',
    price: 28,
    originalPrice: null,
    rating: 4.6,
    reviewCount: 92,
    inStock: true,
    badge: null,
    description:
      'Penetrating oil-varnish blend that enriches grain while hardening inside the wood. The dark walnut tint deepens the figure in lighter domestic hardwoods without obscuring it. Three coats to full cure; recoatable in four hours.',
    specs: {
      Volume: '1 litre',
      Finish: 'Satin penetrating',
      'Recoat time': '4 hours',
      'Full cure': '72 hours',
      Coverage: '8–12 m²/L',
    },
    images: [
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    ],
  },
]

/**
 * Utility: get a product by ID
 */
export function getProduct(id) {
  return PRODUCTS.find(p => p.id === id) ?? null
}

/**
 * Utility: filter + sort products
 */
export function filterProducts({ category = 'all', sort = 'featured', search = '' }) {
  let results = PRODUCTS

  if (category !== 'all') {
    results = results.filter(p => p.category === category)
  }

  if (search.trim()) {
    const q = search.trim().toLowerCase()
    results = results.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }

  switch (sort) {
    case 'price-asc':  return [...results].sort((a, b) => a.price - b.price)
    case 'price-desc': return [...results].sort((a, b) => b.price - a.price)
    case 'rating':     return [...results].sort((a, b) => b.rating - a.rating)
    case 'newest':     return [...results].reverse()
    default:           return results
  }
}
