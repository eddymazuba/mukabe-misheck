import {
  CommissionRecord,
  GalleryItem,
  JournalPost,
  ServicePackage,
  SpecialOffering,
  TestimonialItem,
} from '../types';

export const PHOTOGRAPHER_PROFILE = {
  name: 'Misheck Justin Mukabe',
  shortName: 'Misheck J. Mukabe',
  tagline: 'Capturing Moments, Creating Memories',
  yearsExperience: 8,
  foundedYear: 2018,
  location: 'Makeni Villa, Lusaka, Zambia',
  studioAddress: 'Plot 48, Palm Drive, Makeni Villa, Lusaka',
  phone: '+260 97 742 8910',
  email: 'studio@misheckmukabe.com',
  hours: 'Tuesday – Saturday · 08:30 – 17:30 CAT',
  coordinates: {
    lat: -15.4682,
    lng: 28.2415,
    label: '15.4682° S, 28.2415° E',
  },
  portraitUrl: '/src/assets/images/about_misheck_portrait_1796027835095.jpg',
  heroUrl: '/src/assets/images/hero_signature_frame_1796027833489.jpg',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'golden-hour-kafue',
    title: 'Golden Savannah Vows',
    category: 'Weddings',
    year: '2026',
    location: 'Makeni & Kafue Plains, Lusaka',
    imageUrl: '/src/assets/images/hero_signature_frame_1796027833489.jpg',
    aspect: '4:3',
    client: 'Chanda & Mutale',
    story:
      'Captured twenty minutes before sunset just south of Makeni Villa. Rather than posing the couple rigidly, we walked through tall autumn grass so the natural breeze and rim light carried their laughter.',
    exif: {
      camera: 'Leica SL2-S',
      lens: '35mm Summilux',
      aperture: 'f/2.0',
      shutter: '1/1250s',
      iso: '160',
    },
    featuredSpan: 'wide',
  },
  {
    id: 'studio-chiaroscuro',
    title: 'North Light Study in Linen',
    category: 'Portraits',
    year: '2026',
    location: 'Makeni Villa Studio, Lusaka',
    imageUrl: '/src/assets/images/work_portrait_studio_1796027836176.jpg',
    aspect: '3:4',
    client: 'Mwamba Editorial Series',
    story:
      'Photographed beside the tall east-facing windows of the Makeni Villa studio using only available morning sun and unbleached cotton reflectors to preserve natural skin texture.',
    exif: {
      camera: 'Leica M11',
      lens: '50mm APO-Summicron',
      aperture: 'f/2.8',
      shutter: '1/500s',
      iso: '100',
    },
    featuredSpan: 'tall',
  },
  {
    id: 'courtyard-first-dance',
    title: 'Festoon Twilight First Dance',
    category: 'Weddings',
    year: '2025',
    location: 'Lilayi Garden Estate, Lusaka',
    imageUrl: '/src/assets/images/work_wedding_celebration_1796027835253.jpg',
    aspect: '4:3',
    client: 'Thandiwe & David',
    story:
      'As evening settled under warm courtyard bulbs, family and friends gathered in a tight circle. Working silently without intrusive flash preserved the intimate warmth of the moment.',
    exif: {
      camera: 'Sony A7R V',
      lens: '50mm f/1.2 GM',
      aperture: 'f/1.4',
      shutter: '1/250s',
      iso: '800',
    },
    featuredSpan: 'standard',
  },
  {
    id: 'lusaka-jazz-gala',
    title: 'Brass & Amber Spotlight',
    category: 'Events',
    year: '2025',
    location: 'Mulungushi Cultural Gala, Lusaka',
    imageUrl: '/src/assets/images/work_event_gala_1796027836716.jpg',
    aspect: '4:3',
    client: 'Zambia Arts Patronage Evening',
    story:
      'Balancing deep ambient hall shadows against a single overhead stage spot required careful spot metering so the brass highlights and atmospheric haze stayed crisp and unclipped.',
    exif: {
      camera: 'Sony A7R V',
      lens: '85mm f/1.4 GM',
      aperture: 'f/1.8',
      shutter: '1/320s',
      iso: '1250',
    },
    featuredSpan: 'standard',
  },
  {
    id: 'terracotta-geometry',
    title: 'Acacia Shadow & Travertine',
    category: 'Artistic',
    year: '2026',
    location: 'Makeni Courtyard Monograph',
    imageUrl: '/src/assets/images/work_artistic_monograph_1796027836474.jpg',
    aspect: '4:3',
    client: 'Private Exhibition Print',
    story:
      'Part of a meditative architectural study examining how late-afternoon Zambian light carves geometry across raw masonry and solitary acacia branches.',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: '55mm V',
      aperture: 'f/5.6',
      shutter: '1/400s',
      iso: '64',
    },
    featuredSpan: 'wide',
  },
];

export const COMMISSION_ARCHIVE: CommissionRecord[] = [
  {
    id: 'comm-01',
    title: 'Banda & Phiri Two-Day Traditional & Garden Wedding',
    category: 'Weddings',
    location: 'Makeni Villa & Roma, Lusaka',
    year: '2026',
    deliverable: '640 Curated Frames + Linen Heirloom Album',
  },
  {
    id: 'comm-02',
    title: 'Kabwe Founders & Creative Directors Portrait Monograph',
    category: 'Portraits',
    location: 'Makeni Studio',
    year: '2026',
    deliverable: '42 Editorial Portraits (Print & Press)',
  },
  {
    id: 'comm-03',
    title: 'Southern Africa Architecture & Design Symposium',
    category: 'Events',
    location: 'Lusaka International Convention Centre',
    year: '2025',
    deliverable: 'Same-Day Press Edits + Full Documentary Archive',
  },
  {
    id: 'comm-04',
    title: 'Zambezi Dusk — Limited Edition Fine Art Series',
    category: 'Artistic',
    location: 'Lower Zambezi & Studio Edition',
    year: '2025',
    deliverable: '12 Signed Museum Cotton Rag Prints',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'pkg-wedding-story',
    index: '01',
    name: 'Full-Day Wedding Storytelling',
    category: 'Weddings',
    summary:
      'Unobtrusive documentary coverage from morning preparations through the evening reception, crafted for couples who value candid emotion and timeless color.',
    priceZmw: 'ZMW 18,500',
    priceUsd: '$720',
    duration: 'Up to 10 Hours',
    highlighted: true,
    deliverables: [
      'Pre-wedding consultation at Makeni Villa studio',
      '450+ hand-graded high-resolution photographs',
      '48-hour sneak-peek gallery (25 curated frames)',
      'Private password-protected online print gallery',
    ],
  },
  {
    id: 'pkg-editorial-portrait',
    index: '02',
    name: 'Editorial & Studio Portraiture',
    category: 'Portraits',
    summary:
      'Natural-light or sculpted studio portraiture for individuals, executives, families, and creatives seeking poised, authentic representation.',
    priceZmw: 'ZMW 4,200',
    priceUsd: '$165',
    duration: '90 Minutes',
    deliverables: [
      'Choice of Makeni Villa natural-light studio or outdoor location',
      'Wardrobe & visual direction guidance',
      '25 meticulously retouched archival portraits',
      'Full print release + web-ready crops',
    ],
  },
  {
    id: 'pkg-event-documentary',
    index: '03',
    name: 'Corporate, Gala & Cultural Events',
    category: 'Events',
    summary:
      'Crisp, atmospheric event documentation for summits, gallery openings, brand launches, and private milestone celebrations.',
    priceZmw: 'ZMW 7,800',
    priceUsd: '$305',
    duration: 'Up to 5 Hours',
    deliverables: [
      'Keynote, candid networking & atmosphere coverage',
      '10 express press highlights delivered within 12 hours',
      '180+ edited images delivered within 4 business days',
      'Commercial usage licensing for media & annual reports',
    ],
  },
  {
    id: 'pkg-fine-art',
    index: '04',
    name: 'Fine Art & Brand Lookbooks',
    category: 'Artistic',
    summary:
      'Bespoke visual essays, architectural studies, and limited-edition gallery prints tailored for interior designers, artisans, and cultural brands.',
    priceZmw: 'ZMW 9,500',
    priceUsd: '$370',
    duration: 'Half-Day Production',
    deliverables: [
      'Art direction & location scouting across Lusaka',
      'Medium-format color & monochrome master files',
      '30 campaign-ready editorial images',
      'Optional framed Hahnemuhle cotton rag fine-art prints',
    ],
  },
];

export const SPECIAL_OFFERINGS: SpecialOffering[] = [
  {
    id: 'addon-engagement',
    title: 'Golden Hour Engagement Session',
    detail: '90-minute relaxed pre-wedding session around Makeni Villa or Lilayi.',
    addOnZmw: 'ZMW 2,800',
    addOnUsd: '$110',
  },
  {
    id: 'addon-album',
    title: 'Heirloom Linen Lay-Flat Photobook',
    detail: 'Hand-bound 30x30cm archival album with 60 heavyweight cotton spreads.',
    addOnZmw: 'ZMW 4,500',
    addOnUsd: '$175',
  },
  {
    id: 'addon-second-shooter',
    title: 'Second Associate Photographer',
    detail: 'Simultaneous coverage of guest reactions and dual preparation locations.',
    addOnZmw: 'ZMW 3,600',
    addOnUsd: '$140',
  },
  {
    id: 'addon-destination',
    title: 'Destination Travel Coverage',
    detail: 'Available for Livingstone, Lower Zambezi, Kafue, and Copperbelt commissions.',
    addOnZmw: 'Custom Quote',
    addOnUsd: 'Custom Quote',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-01',
    quote:
      'We were anxious about feeling stiff in front of a camera, yet within ten minutes Misheck had us laughing naturally. Every frame from our Makeni garden ceremony feels alive and unforced.',
    clientName: 'Chanda & Mutale Lungu',
    occasion: 'Full-Day Wedding Commission',
    location: 'Makeni Villa, Lusaka',
    year: '2026',
    outcome: 'Delivered 520 photographs within three weeks, including 28 next-day highlights.',
  },
  {
    id: 'test-02',
    quote:
      'Misheck has an extraordinary eye for quiet natural light. For our architecture firm’s executive portraits, he replaced generic office backdrops with warm, dignified frames that elevated our entire brand.',
    clientName: 'Dr. Natasha Tembo',
    occasion: 'Principal Architect, Studio Zambezi',
    location: 'Lusaka',
    year: '2026',
    outcome: 'Featured across international design press and the firm’s annual monograph.',
  },
  {
    id: 'test-03',
    quote:
      'Our annual patronage gala moves quickly in low candlelight. Misheck worked discreetly all evening and still delivered crisp, atmospheric press selects before breakfast the very next morning.',
    clientName: 'Kelvin Sichone',
    occasion: 'Director, Zambia Arts Patronage Evening',
    location: 'Mulungushi, Lusaka',
    year: '2025',
    outcome: '12-hour express press turnaround with 210 curated event images.',
  },
  {
    id: 'test-04',
    quote:
      'Purchasing Misheck’s framed acacia shadow study transformed our dining room. His attention to tonal depth and archival print paper rivals international gallery editions.',
    clientName: 'Elena & Patrick Mwansa',
    occasion: 'Fine Art Print Collectors',
    location: 'Leopards Hill, Lusaka',
    year: '2025',
    outcome: 'Commissioned three museum-grade prints for their private residence.',
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'journal-golden-hour',
    title: 'Chasing Golden Hour in Makeni Villa: Why Light Shapes Emotion',
    topic: 'Lighting & Craft',
    date: 'October 2026',
    readTime: '4 min read',
    excerpt:
      'How scheduling outdoor portraits forty minutes before dusk transforms harsh midday contrast into luminous skin tones and calm storytelling.',
    takeaway: 'Plan outdoor couple or family portraits between 16:45 and 17:40 CAT during dry season for effortless rim light.',
    content: [
      'After eight years of photographing weddings and portraits across Lusaka, the single most transformative decision we make with clients happens long before a shutter is pressed: timing the light.',
      'In Makeni Villa, late afternoon sun filters low through acacia canopies, softening shadows and wrapping subjects in warm amber rim light. Instead of relying on heavy artificial strobes that disrupt quiet moments, working with directional natural light allows people to forget the camera is even present.',
      'When we plan a wedding timeline or portrait session, we always carve out twenty-five unhurried minutes right before sunset. That brief pause gives couples space to breathe—and consistently produces the photographs that hang on their walls for decades.',
    ],
  },
  {
    id: 'journal-candid-direction',
    title: 'Gentle Direction Over Rigid Posing: Helping Camera-Shy Clients Relax',
    topic: 'Portrait Philosophy',
    date: 'September 2026',
    readTime: '3 min read',
    excerpt:
      'Most people tell me they feel awkward in front of a lens. Here is how movement, conversation, and quiet pacing replace stiff smiles with genuine presence.',
    takeaway: 'Focus on small physical actions—walking slowly, adjusting a cuff, or sharing a quiet conversation—rather than holding a freeze.',
    content: [
      'Almost every person who steps into my Makeni Villa studio begins with the same confession: "I never know what to do with my hands." That self-consciousness disappears the moment we stop treating a portrait like a static pose.',
      'During portrait sessions, I give simple spatial prompts instead of micromanaging angles. Walking slowly toward a sunlit wall, pausing by a window frame, or continuing a natural conversation brings genuine micro-expressions to the surface.',
      'My responsibility as a photographer with eight years behind the lens is not to manufacture emotion, but to build an unhurried environment where honest character shows up effortlessly.',
    ],
  },
  {
    id: 'journal-archival-prints',
    title: 'Beyond the Screen: Why Your Favorite Photographs Belong on Cotton Paper',
    topic: 'Archival Prints',
    date: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Digital galleries make sharing effortless, yet tactile linen albums and museum-grade paper turn fleeting moments into lasting family heirlooms.',
    takeaway: 'Select 30 to 40 storytelling frames from any major milestone and print them on acid-free cotton rag paper.',
    content: [
      'Phones upgrade every two years and cloud folders quietly fill with thousands of forgotten files. When you hold a heavy linen-bound photobook or view a framed print in natural morning light, the pace of memory slows down.',
      'Every print leaving our Makeni Villa studio is soft-proofed for warm neutral blacks and natural skin tones on archival cotton rag stock rated to resist fading for over a century.',
      'Whether from an intimate wedding reception or a quiet studio portrait, printing your defining images ensures future generations can experience those memories without needing a password.',
    ],
  },
];
