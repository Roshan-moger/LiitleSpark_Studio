/**
 * Promo reels shown in the "Watch" section, one tab per live collection.
 * Videos: /public/reels/<collection>/<slug>.mp4  ·  Posters: same name, .jpg
 * Price and buy link come from products.ts via productId.
 */
export type WatchTab = 'planners' | 'mandalas' | 'kids';

export interface WatchReel {
  productId: string;
  slug: string;
  name: string;
}

export const WATCH_TABS: { id: WatchTab; label: string }[] = [
  { id: 'planners', label: '2027 planners' },
  { id: 'mandalas', label: 'Mandalas' },
  { id: 'kids', label: 'Kids packs' },
];

export const WATCH_REELS: Record<WatchTab, WatchReel[]> = {
  planners: [
    { productId: 'p-theme-lav', slug: 'planner-01-soft-lavender', name: 'Soft Lavender' },
    { productId: 'p-theme-sage', slug: 'planner-02-sage-botanical', name: 'Sage Botanical' },
    { productId: 'p-theme-beige', slug: 'planner-03-minimal-beige', name: 'Minimal Beige' },
    { productId: 'p-theme-gold', slug: 'planner-04-midnight-gold', name: 'Midnight Gold' },
    { productId: 'pm-calendar', slug: 'planner-05-monthly-calendar-mini', name: 'Monthly Calendar' },
    { productId: 'pm-budget', slug: 'planner-06-budget-savings-mini', name: 'Budget & Savings' },
    { productId: 'pm-wellness', slug: 'planner-07-habit-wellness-mini', name: 'Habit & Wellness' },
    { productId: 'pm-study', slug: 'planner-08-student-study-mini', name: 'Student & Study' },
  ],
  mandalas: [
    { productId: 'mandala-200-master', slug: 'mandala-09-all-200-bundle', name: 'All 200 Mandalas' },
    { productId: 'm-pack-cm', slug: 'mandala-01-classic-concentric', name: 'Classic' },
    { productId: 'm-pack-as', slug: 'mandala-02-animals-birds', name: 'Animals & Birds' },
    { productId: 'm-pack-ca', slug: 'mandala-03-cute-characters', name: 'Cute Characters' },
    { productId: 'm-pack-op', slug: 'mandala-04-3d-optical', name: '3D Optical' },
    { productId: 'm-pack-or', slug: 'mandala-05-origami-spirals', name: 'Origami Spirals' },
    { productId: 'm-pack-fl', slug: 'mandala-06-floral-clusters', name: 'Floral' },
    { productId: 'm-pack-lf', slug: 'mandala-07-feather-fan', name: 'Feather & Fan' },
    { productId: 'm-pack-dt', slug: 'mandala-08-dot-jewel', name: 'Dot & Jewel' },
  ],
  kids: [
    { productId: 'kids-207-full', slug: 'kids-09-all-207-pages', name: 'All 207 Pages' },
    { productId: 'kids-pack-animals', slug: 'kids-01-animals', name: 'Animals' },
    { productId: 'kids-pack-birds', slug: 'kids-02-birds-insects', name: 'Birds & Insects' },
    { productId: 'kids-pack-objects', slug: 'kids-03-everyday-objects', name: 'Everyday Objects' },
    { productId: 'kids-pack-fantasy', slug: 'kids-04-fantasy-fun', name: 'Fantasy & Fun' },
    { productId: 'kids-pack-flowers', slug: 'kids-05-flowers-nature', name: 'Flowers & Nature' },
    { productId: 'kids-pack-fruits', slug: 'kids-06-fruits-vegetables', name: 'Fruits & Veggies' },
    { productId: 'kids-pack-guided', slug: 'kids-07-guided-activities', name: 'Guided Activities' },
    { productId: 'kids-pack-vehicles', slug: 'kids-08-vehicles', name: 'Vehicles' },
  ],
};
