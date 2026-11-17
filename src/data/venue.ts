export interface MenuSheet {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  thumbnail: string;
  aspectRatio: string;
}

export interface ReservationZone {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  capacity: string;
}

export const VENUE_INFO = {
  name: 'IGNNA',
  tagline: 'Cocktail Bar & Rooftop Restaurant',
  address: 'Sterling Road, Nungambakkam, Chennai, Tamil Nadu 600034',
  area: 'Sterling Road · Nungambakkam',
  city: 'Chennai',
  hours: 'Monday – Sunday · 12:00 PM – 12:30 AM',
  timingSlots: '12:00 PM – 12:30 AM Daily',
  phone: '+91 98400 00000',
  phoneRaw: '+919840000000',
  instagram: '@ignna.chennai',
  instagramUrl: 'https://instagram.com/ignna.chennai',
  valet: 'Valet parking available at the door',
  mapsQueryUrl: 'https://maps.google.com/?q=IGNNA+Sterling+Road+Nungambakkam+Chennai',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.584344754546!2d80.237258!3d13.061543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52667123456789%3A0xabcdef0123456789!2sSterling%20Rd%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  policies: [
    { title: 'Smart Casual Dress Code', desc: 'We encourage chic evening wear. Slippers, gym wear and beachwear are politely discouraged.' },
    { title: '15-Minute Table Hold', desc: 'Tables are held for 15 minutes past reservation time before being released to waitlist guests.' },
    { title: 'Valet at the Door', desc: 'Complimentary valet parking available on Sterling Road for all seated guests.' },
    { title: 'Age Policy', desc: 'Guests under 21 are welcome in the dining section until 8:00 PM. Bar area is strictly 21+.' }
  ]
};

export const MENU_SHEETS: MenuSheet[] = [
  {
    id: 'bar-1',
    title: 'Signature Cocktails 2026',
    subtitle: 'Artisanal mixology, botanicals, culinary pairings & zero sugar',
    badge: 'Curated 2026 List',
    image: '/images/menus/bar-1.avif',
    thumbnail: '/images/menus/bar-1.avif',
    aspectRatio: '1683 / 1190',
  },
  {
    id: 'bar-2',
    title: 'Sunday Low-ABV & Dessert',
    subtitle: 'Afternoon spritzes, tea infusions, spirit-free hydration & sweet finishes',
    badge: 'Low-ABV & Dessert',
    image: '/images/menus/bar-2.avif',
    thumbnail: '/images/menus/bar-2.avif',
    aspectRatio: '1600 / 1131',
  },
  {
    id: 'bar-3',
    title: 'Drinks First — Classics & Spirits',
    subtitle: 'Timeless pours, G&Ts, draught beers, single malts & agave cellar',
    badge: 'Classics & Cellar',
    image: '/images/menus/bar-3.jpg',
    thumbnail: '/images/menus/bar-3.jpg',
    aspectRatio: '3840 / 2714',
  },
  {
    id: 'food',
    title: 'Kitchen & Sharing Boards',
    subtitle: 'Moroccan-Mediterranean tapas, charred flatbreads, skewers & communal boards',
    badge: 'Full Kitchen Menu',
    image: '/images/menus/food.avif',
    thumbnail: '/images/menus/food.avif',
    aspectRatio: '1683 / 1190',
  },
];

export const RESERVATION_ZONES: ReservationZone[] = [
  {
    id: 'rooftop',
    name: 'Draped Rooftop Deck',
    tagline: 'Open Sky & Breezy Canopies',
    description: 'Under billowing linen fabrics and star-lit skies, catching the coastal evening breeze above Sterling Road.',
    image: '/images/hero-rooftop.jpg',
    capacity: '2 to 12 Guests',
  },
  {
    id: 'lounge',
    name: 'Terracotta Indoor Lounge',
    tagline: 'Warm Alcoves & Rattan Seating',
    description: 'Lime-washed terracotta walls, sunburst mirrors, and low bohemian tables bathed in amber lantern glow.',
    image: '/images/visit-interior.jpg',
    capacity: '2 to 8 Guests',
  },
  {
    id: 'bar',
    name: "Mixologist Bar Counter",
    tagline: 'Front-Row Mixology Experience',
    description: 'High-backed leather stools along the marble bar counter with front-row view of live ice carving and botanical infusions.',
    image: '/images/lamps.jpg',
    capacity: '1 to 4 Guests',
  },
];

export const RESERVATION_SESSIONS = [
  { id: 'lunch', label: 'Afternoon Lunch', time: '1:00 PM', desc: 'Breezy sunlit tapas & Sunday spritzes' },
  { id: 'sunset', label: 'Sunset Sips', time: '6:30 PM', desc: 'Golden hour twilight & aperitivos' },
  { id: 'prime', label: 'Prime Night', time: '9:00 PM', desc: 'High energy dining & crafted pours' },
  { id: 'late', label: 'Late Pour', time: '10:30 PM', desc: 'Midnight cocktails, digestifs & house beats' },
];

export const PARTY_SIZES = [
  { id: '2', label: '2 Guests', subtitle: 'Intimate table' },
  { id: '4', label: '4 Guests', subtitle: 'Booth / Terrace' },
  { id: '6', label: '6 Guests', subtitle: 'Dining group' },
  { id: '8+', label: '8+ Group', subtitle: 'Communal lounge' },
];
