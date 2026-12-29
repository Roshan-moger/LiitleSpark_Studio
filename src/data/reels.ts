/**
 * =====================================================================
 *  LITTLESPARK STUDIO — PROMOTION & MARKETING REELS (9:16 VOICED MP4)
 *  All 15 vertical voiced promo reels live in /public/reels/ with
 *  lightweight poster JPEGs in /public/reels/posters/ so the page loads
 *  instantly (videos stream only when a visitor clicks Play).
 * =====================================================================
 */

export type ReelCategory = 'all' | 'mandalas' | 'kids' | 'planners' | 'cozy';

export interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ReelCategory, 'all'>;
  videoSrc: string;
  posterSrc: string;
  duration: string;
  badge: string;
  accent: string;
  priceLabel: string;
  targetCollection: 'mandalas' | 'kids' | 'planners' | 'cozy';
  buyUrl?: string;
  caption: string;
  hashtags: string;
}

export const REEL_CATEGORIES: { id: ReelCategory; label: string }[] = [
  { id: 'all', label: 'All 15 Reels' },
  { id: 'mandalas', label: 'Mandalas (4)' },
  { id: 'kids', label: 'Kids Packs (9)' },
  { id: 'planners', label: '2027 Planners (1)' },
  { id: 'cozy', label: 'Cozy Coloring (1)' },
];

export const REELS: ReelItem[] = [
  // ---- MANDALAS (4 REELS) ----
  {
    id: 'reel-mandala-bw',
    title: '200 Unique Mandala Drawings',
    subtitle: 'Pen, Pencil Drawing & Pencil Filling — 8 Styles',
    category: 'mandalas',
    videoSrc: '/reels/reel-01-bw-mandala-drawings.mp4',
    posterSrc: '/reels/posters/reel-01-bw-mandala-drawings.jpg',
    duration: '0:30',
    badge: 'BESTSELLER',
    accent: '#141B29',
    priceLabel: '₹29 – ₹199',
    targetCollection: 'mandalas',
    caption:
      '200 Unique Mandala Drawing Templates — perfect for black-pen tracing, pencil drawing, graphite shading & pencil filling! Pick 25, 50, 100, 150 or ALL 200 pages. Instant PDF download — Follow LittleSpark Studio for more art packs & freebies!',
    hashtags: '#MandalaArt #MandalaDrawing #PencilShading #PrintablePDF #LittleSparkStudio #MindfulArt #DrawingTemplates',
  },
  {
    id: 'reel-mandala-animals',
    title: 'Animals & Birds Mandala Pack',
    subtitle: 'Swan, Peacock, Owl, Elephant & Cute Zentangle',
    category: 'mandalas',
    videoSrc: '/reels/reel-02-animals-birds-bw.mp4',
    posterSrc: '/reels/posters/reel-02-animals-birds-bw.jpg',
    duration: '0:25',
    badge: 'PEN & PENCIL',
    accent: '#1F5E5B',
    priceLabel: 'From ₹29',
    targetCollection: 'mandalas',
    caption:
      'Graceful swans, peacocks, owls & elephants filled with intricate zentangle patterns! Great for black fineliners, pencil drawing & framing as wall art. Comment "MANDALA" or visit our store link in bio!',
    hashtags: '#AnimalMandala #BirdMandala #ZentangleArt #BlackAndWhiteArt #WallArtPrintables #LittleSparkStudio',
  },
  {
    id: 'reel-mandala-3d',
    title: '3D Optical & Origami Spirals',
    subtitle: 'Hypnotic Depth Illusions & Folded Paper Ribbons',
    category: 'mandalas',
    videoSrc: '/reels/reel-03-3d-origami-bw.mp4',
    posterSrc: '/reels/posters/reel-03-3d-origami-bw.jpg',
    duration: '0:24',
    badge: '3D ILLUSION',
    accent: '#2E3B6E',
    priceLabel: '₹29 / ₹49 Combo',
    targetCollection: 'mandalas',
    caption:
      'Mind-bending 3D Optical Geometric vortexes & folded Origami Ribbon Spiral mandalas! Designed to look incredible in pure black ink or soft graphite pencil shading. Grab the 50-page combo for just ₹49!',
    hashtags: '#3DMandala #OpticalIllusionArt #OrigamiMandala #InkDrawing #PencilArt #LittleSparkStudio',
  },
  {
    id: 'reel-mandala-jewel',
    title: 'Dot & Ornate Jewel Coloring',
    subtitle: 'Metallic Gel Pens & Rich Jewel-Tone Edition',
    category: 'mandalas',
    videoSrc: '/reels/reel-04-jewel-coloring-edition.mp4',
    posterSrc: '/reels/posters/reel-04-jewel-coloring-edition.jpg',
    duration: '0:23',
    badge: 'JEWEL COLORING',
    accent: '#1F3A68',
    priceLabel: 'From ₹29',
    targetCollection: 'mandalas',
    caption:
      'Our ONLY jewel-tone mandala coloring edition! 25 heirloom pearl-dot & ornate lotus crown designs built for metallic gold/silver gel pens & rich colored pencils. Instant PDF print anytime!',
    hashtags: '#DotMandala #JewelMandala #AdultColoring #ColoringBookPDF #MetallicPens #LittleSparkStudio',
  },

  // ---- 2027 PLANNERS (1 REEL) ----
  {
    id: 'reel-planner-2027',
    title: '2027 Aesthetic Life Planners',
    subtitle: '4 Luxury Themes · Pure Vector · Print or GoodNotes',
    category: 'planners',
    videoSrc: '/reels/reel-05-2027-planner-launch.mp4',
    posterSrc: '/reels/posters/reel-05-2027-planner-launch.jpg',
    duration: '0:28',
    badge: 'NEW YEAR 2027',
    accent: '#3D352E',
    priceLabel: '₹49 – ₹249',
    targetCollection: 'planners',
    caption:
      'Plan your calmest, most organized 2027! 4 pure-vector themes (Minimal Beige, Sage Botanical, Soft Lavender & Midnight Gold) with exact 2027 dates, ₹ Rupee budget, habit trackers, mood pixels & study sheets. Print on A4 or import into GoodNotes!',
    hashtags: '#2027Planner #DigitalPlanner #PrintablePlanner #GoodNotesPlanner #AestheticStationery #LittleSparkStudio',
  },

  // ---- COZY BOLD & EASY COLORING (1 REEL) ----
  {
    id: 'reel-cozy-coloring',
    title: '200 Cozy Bold & Easy Coloring',
    subtitle: 'Chunky Marker-Friendly Relaxing Scenes',
    category: 'cozy',
    videoSrc: '/reels/reel-07-cozy-coloring-teaser.mp4',
    posterSrc: '/reels/posters/reel-07-cozy-coloring-teaser.jpg',
    duration: '0:34',
    badge: 'VIRAL FAVORITE',
    accent: '#6B4E42',
    priceLabel: '₹29 – ₹199',
    targetCollection: 'cozy',
    caption:
      'Unwind in 15 minutes with our viral Cozy Bold & Easy Coloring Book! 200 chunky-line pages across bedrooms, cute cafés, kawaii kitchens, cozy animals, plants, spa nights, shops & rainy campfires. Instant PDF download!',
    hashtags: '#BoldAndEasyColoring #CozyColoringBook #AlcoholMarkers #StressReliefArt #PrintableColoring #LittleSparkStudio',
  },

  // ---- KIDS DRAWING TEMPLATES (9 REAL PDF REELS) ----
  {
    id: 'reel-kids-all207',
    title: 'Kids All-in-One 207 Bundle',
    subtitle: 'Every Kids Category in 1 Value Pack — ₹199',
    category: 'kids',
    videoSrc: '/reels/kids-09-all-207-bundle.mp4',
    posterSrc: '/reels/posters/kids-09-all-207-bundle.jpg',
    duration: '0:27',
    badge: 'LIVE · ₹199',
    accent: '#1F5E5B',
    priceLabel: '₹199',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/all-in-one-207-kids-drawing-templates-printable',
    caption:
      'Screen-free creative fun for kids! Get ALL 207 printable drawing templates across 8 categories for just ₹199 — instant UPI download on pdfcart.in!',
    hashtags: '#KidsDrawing #PrintableActivities #ScreenFreeKids #PreschoolWorksheets #KidsArt #LittleSparkStudio',
  },
  {
    id: 'reel-kids-animals',
    title: 'Kids Animals Pack (38 Pages)',
    subtitle: 'Lions, Elephants, Dogs, Cats & More — ₹20',
    category: 'kids',
    videoSrc: '/reels/kids-01-animals-38pg.mp4',
    posterSrc: '/reels/posters/kids-01-animals-38pg.jpg',
    duration: '0:18',
    badge: 'LIVE · ₹20',
    accent: '#1F5E5B',
    priceLabel: '₹20',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/animals-drawing-pack-38-printable-pages-for-kids',
    caption:
      '38 adorable printable animal drawing pages for kids — just ₹20! Print at home forever and keep little hands happily creating.',
    hashtags: '#KidsDrawing #AnimalDrawing #EasyDrawingForKids #PrintablePDF #LittleSparkStudio',
  },
  {
    id: 'reel-kids-birds',
    title: 'Kids Birds & Insects (25 Pg)',
    subtitle: 'Butterflies, Bees, Owls & Birds — ₹20',
    category: 'kids',
    videoSrc: '/reels/kids-02-birds-insects-25pg.mp4',
    posterSrc: '/reels/posters/kids-02-birds-insects-25pg.jpg',
    duration: '0:17',
    badge: 'LIVE · ₹20',
    accent: '#2E4A3E',
    priceLabel: '₹20',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/birds-and-insects-drawing-pack-25-printable-page',
    caption:
      '25 crisp bird, butterfly & friendly insect drawing templates for kids — only ₹20 on PDFCart!',
    hashtags: '#BirdsDrawing #KidsWorksheets #PrintableFun #LittleSparkStudio',
  },
  {
    id: 'reel-kids-objects',
    title: 'Kids Everyday Objects (25 Pg)',
    subtitle: 'Toys, Cups, Lamps & Learning Shapes — ₹20',
    category: 'kids',
    videoSrc: '/reels/kids-03-everyday-objects-25pg.mp4',
    posterSrc: '/reels/posters/kids-03-everyday-objects-25pg.jpg',
    duration: '0:16',
    badge: 'LIVE · ₹20',
    accent: '#1D3557',
    priceLabel: '₹20',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/everyday-objects-drawing-pack-25-printable-pages',
    caption:
      '25 everyday object drawing pages to build early sketching confidence — instant PDFCart download for just ₹20!',
    hashtags: '#KidsDrawing #EarlyLearning #TracingSheets #LittleSparkStudio',
  },
  {
    id: 'reel-kids-fantasy',
    title: 'Kids Fantasy & Fun (24 Pg)',
    subtitle: 'Unicorns, Castles & Rockets — ₹20',
    category: 'kids',
    videoSrc: '/reels/kids-04-fantasy-fun-24pg.mp4',
    posterSrc: '/reels/posters/kids-04-fantasy-fun-24pg.jpg',
    duration: '0:16',
    badge: 'LIVE · ₹20',
    accent: '#6A4C7C',
    priceLabel: '₹20',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/fantasy-and-fun-drawing-pack-24-printable-pages',
    caption:
      'Unicorns, castles, rockets & magical fun! 24 printable fantasy drawing pages for kids — just ₹20!',
    hashtags: '#FantasyDrawing #KidsActivities #UnicornArt #LittleSparkStudio',
  },
  {
    id: 'reel-kids-flowers',
    title: 'Kids Flowers & Nature (25 Pg)',
    subtitle: 'Blooms, Trees, Clouds & Leaves — ₹20',
    category: 'kids',
    videoSrc: '/reels/kids-05-flowers-nature-25pg.mp4',
    posterSrc: '/reels/posters/kids-05-flowers-nature-25pg.jpg',
    duration: '0:15',
    badge: 'LIVE · ₹20',
    accent: '#3B6B4F',
    priceLabel: '₹20',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/flowers-and-nature-drawing-pack-25-printable-pag',
    caption:
      '25 blooming flowers, trees & nature drawing sheets made easy for young artists — only ₹20 on PDFCart!',
    hashtags: '#FlowerDrawing #NatureArtForKids #PrintablePDF #LittleSparkStudio',
  },
  {
    id: 'reel-kids-fruits',
    title: 'Kids Fruits & Veggies (25 Pg)',
    subtitle: 'Fun Preschool Food Drawing Pack — ₹20',
    category: 'kids',
    videoSrc: '/reels/kids-06-fruits-veg-25pg.mp4',
    posterSrc: '/reels/posters/kids-06-fruits-veg-25pg.jpg',
    duration: '0:16',
    badge: 'LIVE · ₹20',
    accent: '#6E4B2F',
    priceLabel: '₹20',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/fruits-and-vegetables-drawing-pack-25-printable',
    caption:
      '25 friendly fruit & vegetable drawing sheets — awesome for preschool learning & home fun at just ₹20!',
    hashtags: '#FruitDrawing #PreschoolArt #KidsPrintables #LittleSparkStudio',
  },
  {
    id: 'reel-kids-guided',
    title: 'Guided Drawing Activities (20 Pg)',
    subtitle: 'Focus & Hand-Eye Coordination — ₹20',
    category: 'kids',
    videoSrc: '/reels/kids-07-guided-activities-20pg.mp4',
    posterSrc: '/reels/posters/kids-07-guided-activities-20pg.jpg',
    duration: '0:16',
    badge: 'LIVE · ₹20',
    accent: '#2E3B6E',
    priceLabel: '₹20',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/guided-drawing-activities-20-printable-pages-for',
    caption:
      '20 engaging guided drawing activity sheets designed to build focus & creativity screen-free — just ₹20!',
    hashtags: '#GuidedDrawing #ActivitySheets #ScreenFreeFun #LittleSparkStudio',
  },
  {
    id: 'reel-kids-vehicles',
    title: 'Kids Vehicles Pack (25 Pg)',
    subtitle: 'Cars, Trains, Planes & Ships — ₹20',
    category: 'kids',
    videoSrc: '/reels/kids-08-vehicles-25pg.mp4',
    posterSrc: '/reels/posters/kids-08-vehicles-25pg.jpg',
    duration: '0:17',
    badge: 'LIVE · ₹20',
    accent: '#141B29',
    priceLabel: '₹20',
    targetCollection: 'kids',
    buyUrl: 'https://pdfcart.in/p/vehicles-drawing-pack-25-printable-pages-for-kid',
    caption:
      'Cars, trains, planes, ships & buses! 25 printable vehicle drawing sheets for kids — instant PDFCart download for just ₹20!',
    hashtags: '#VehicleDrawing #KidsDrawingTemplates #PrintableFun #LittleSparkStudio',
  },
];
