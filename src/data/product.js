export const brand = {
  name: 'NativePath',
  logoSrc: '/nativepath-logo.svg',
  freeShippingThreshold: 50,
  tagline: 'Get on The Path. Stay on The Path.',
};

const unflavoredImages = [
  {
    src: '/images/product/collagen-unflavored.jpg',
    alt: 'Original Collagen Peptides Unflavored front',
    showBadge: true,
  },
  {
    src: '/images/product/collagen-unflavored-2.jpg',
    alt: 'Original Collagen Peptides Unflavored bag',
  },
  {
    src: '/images/product/collagen-lifestyle.jpg',
    alt: 'Original Collagen Peptides lifestyle',
  },
];

const chocolateImages = [
  {
    src: '/images/product/collagen-chocolate.jpg',
    alt: 'Collagen Peptides Chocolate front',
    showBadge: true,
  },
  {
    src: '/images/product/collagen-lifestyle.jpg',
    alt: 'Collagen Peptides lifestyle',
  },
];

export const product = {
  title: 'Original Collagen Peptides',
  subtitle: 'Grass-Fed · Unflavored or Chocolate',
  badge: 'Best Seller',
  rating: 5,
  reviewCount: 4821,
  description:
    'Restore your skin, hair, nails, bones, and joints with grass-fed collagen peptides. Clean, science-backed nutrition made with ingredients found in nature—not a laboratory.',
  serving: 'Mix into coffee, smoothies, or recipes daily.',
  images: unflavoredImages,
  colors: [
    {
      id: 'unflavored',
      label: 'Unflavored',
      hex: '#F6F0EA',
      images: unflavoredImages,
    },
    {
      id: 'chocolate',
      label: 'Chocolate',
      hex: '#5C3A2E',
      images: chocolateImages,
    },
  ],
  sizes: [
    { id: 'tub', label: '1 Tub', price: 37.99 },
    { id: 'tub-2', label: '2 Tubs', price: 71.98 },
    { id: 'tub-3', label: '3 Tubs', price: 101.97 },
  ],
  frequencies: [],
  benefits: [
    'Grass-fed collagen peptides',
    'Supports skin, hair, nails, bones & joints',
    'No gluten, dairy, soy, seed oils, or sugar',
    'Third-party tested · Made in the USA',
  ],
  ingredients: 'Grass-fed bovine collagen peptides',
  howToUse: 'Mix 1–2 scoops into hot or cold liquids daily.',
};

export const shippingOptions = [
  { value: 'Ground - $5.99', title: 'Ground', subtitle: '5-7 business days', price: '$5.99' },
  { value: 'Express - $12.99', title: 'Express', subtitle: '2-3 business days', price: '$12.99' },
  { value: 'Overnight - $24.99', title: 'Overnight', subtitle: 'Next business day', price: '$24.99' },
];

export const pickupLocations = [
  { name: 'Austin hub', address: '1200 Barton Springs Rd, Austin, TX 78704', dist: '0.2 mi' },
  { name: 'Downtown locker', address: '301 Congress Ave, Austin, TX 78701', dist: '1.1 mi' },
  { name: 'North station', address: '10000 N Lamar Blvd, Austin, TX 78753', dist: '3.4 mi' },
];

export const timeSlots = [
  '9am-10am',
  '10am-11am',
  '11am-12pm',
  '1pm-2pm',
  '2pm-3pm',
];

export const usStates = [
  { code: 'AL', name: 'Alabama' },
  { code: 'AK', name: 'Alaska' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' },
  { code: 'CA', name: 'California' },
  { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' },
  { code: 'DE', name: 'Delaware' },
  { code: 'FL', name: 'Florida' },
  { code: 'GA', name: 'Georgia' },
  { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' },
  { code: 'IL', name: 'Illinois' },
  { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' },
  { code: 'KS', name: 'Kansas' },
  { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' },
  { code: 'ME', name: 'Maine' },
  { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' },
  { code: 'MI', name: 'Michigan' },
  { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' },
  { code: 'MO', name: 'Missouri' },
  { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' },
  { code: 'NV', name: 'Nevada' },
  { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' },
  { code: 'ND', name: 'North Dakota' },
  { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' },
  { code: 'OR', name: 'Oregon' },
  { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' },
  { code: 'SC', name: 'South Carolina' },
  { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' },
  { code: 'TX', name: 'Texas' },
  { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' },
  { code: 'VA', name: 'Virginia' },
  { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' },
  { code: 'WI', name: 'Wisconsin' },
  { code: 'WY', name: 'Wyoming' },
  { code: 'DC', name: 'District of Columbia' },
];
