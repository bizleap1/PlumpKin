import prodGentleBodyWash from '../assets/products/prod-gentle-body-wash.webp';
import prodDailyMilkLotion from '../assets/products/prod-daily-milk-lotion.webp';
import prodOatCalmingCream from '../assets/products/prod-oat-calming-cream.jpg';
import prodChamomileBabyOil from '../assets/products/prod-chamomile-baby-oil.jpg';
import prodTearFreeShampoo from '../assets/products/prod-tear-free-shampoo.webp';
import prodSoothingDiaperBalm from '../assets/products/prod-soothing-diaper-balm.jpg';
import prodBabyEssentialsKit from '../assets/products/prod-baby-essentials-kit.jpg';
import prodLittleLoveGiftBox from '../assets/products/prod-little-love-gift-box.jpg';
import heroMotherBaby from '../assets/images/hero-mother-baby.webp';
import bathCollectionBanner from '../assets/images/bath-collection-banner.webp';
import ingredientsBotanicals from '../assets/images/ingredients-botanicals.webp';
import storyParentChild from '../assets/images/story-parent-child.webp';

export const CATEGORIES = [
  {
    id: 'bath-body',
    slug: 'bath-body',
    name: 'Bath & Body',
    shortLabel: 'Bath Care',
    description: 'Comforting cleansers and wash essentials made for happy, tear-free bath-time rituals.',
    bgClass: 'bg-sky-mist',
    badgeClass: 'bg-sky-blue text-warm-cocoa',
    accentColor: '#60C1E5',
    image: bathCollectionBanner,
  },
  {
    id: 'daily-moisturising',
    slug: 'daily-moisturising',
    name: 'Daily Moisturising',
    shortLabel: 'Moisturising',
    description: 'Soft, lightweight lotions and rich creams designed to keep little skin supple and comfortable.',
    bgClass: 'bg-peach-tint',
    badgeClass: 'bg-soft-apricot text-warm-cocoa',
    accentColor: '#F29F67',
    image: prodDailyMilkLotion,
  },
  {
    id: 'gentle-cleansing',
    slug: 'gentle-cleansing',
    name: 'Gentle Cleansing',
    shortLabel: 'Cleansing',
    description: 'Mild everyday formulas created to rinse clean without leaving delicate hair or skin dry.',
    bgClass: 'bg-oat-foam',
    badgeClass: 'bg-warm-cocoa text-warm-cream',
    accentColor: '#4A3222',
    image: prodTearFreeShampoo,
  },
  {
    id: 'baby-essentials',
    slug: 'baby-essentials',
    name: 'Baby Essentials',
    shortLabel: 'Essentials',
    description: 'Thoughtful nursery staples from calming massage oil to protective everyday balms.',
    bgClass: 'bg-sage-mist',
    badgeClass: 'bg-natural-green text-warm-cream',
    accentColor: '#306D29',
    image: prodBabyEssentialsKit,
  },
  {
    id: 'gift-sets',
    slug: 'gift-sets',
    name: 'Gift Sets',
    shortLabel: 'Gift Sets',
    description: 'Curated keepsake bundles wrapped with warmth for welcoming new little ones.',
    bgClass: 'bg-oat-tint',
    badgeClass: 'bg-warm-pumpkin text-warm-cocoa',
    accentColor: '#E87A24',
    image: prodLittleLoveGiftBox,
  },
];

// Clearly identified demonstration catalogue incorporating PlumpKin label botanicals
export const PRODUCTS = [
  {
    id: 'pk-body-wash-01',
    slug: 'cloud-soft-body-wash',
    name: 'Nourishing Everyday Body Wash',
    category: 'bath-body',
    categoryLabel: 'Bath Care',
    isBathCare: true,
    featured: true,
    badge: 'Bath Favourite',
    size: '300 ml / 10.1 fl oz',
    price: 18.0,
    shortDescription: 'Cleanses and nourishes with Pumpkin Seed Oil, Squalane & Pro-vitamin B5.',
    overview:
      'Thoughtfully crafted for calm evening baths and happy splashes, this mild everyday wash creates a soft lather that cleanses without stripping delicate skin.',
    ingredientsNote:
      'Featuring Pumpkin Seed Oil, plant-derived Squalane, and Pro-vitamin B5 alongside gentle coconut-derived cleansers. Full INCI disclosures will accompany commercial launch.',
    howToUse:
      'Pour a small amount onto a damp washcloth or into warm running bath water. Gently cleanse skin, then rinse thoroughly with warm water and pat dry with a soft towel.',
    productInfo:
      'Thoughtfully made for gentle everyday bath routines (ages 3–12 years and family care prototype).',
    images: [prodGentleBodyWash, bathCollectionBanner, storyParentChild],
  },
  {
    id: 'pk-milk-lotion-02',
    slug: 'everyday-pumpkin-body-lotion',
    name: 'Lightweight Daily Body Lotion',
    category: 'daily-moisturising',
    categoryLabel: 'Daily Moisturising',
    isBathCare: false,
    featured: true,
    badge: 'Daily Essential',
    size: '300 ml / 10.1 fl oz',
    price: 22.0,
    shortDescription: 'Non-greasy, lightweight care with Pumpkin Seed Oil, Seabuckthorn & Ceramides.',
    overview:
      'A breathable, non-greasy everyday lotion crafted for post-bath cuddles and morning dressing routines, leaving little skin velvety soft.',
    ingredientsNote:
      'Blended with Pumpkin Seed Oil, Seabuckthorn extract, Ceramides, and soothing oat emollients. Full INCI disclosures will accompany commercial launch.',
    howToUse:
      'Warm a small pump between your palms and smooth gently over clean skin after bathing or whenever skin feels dry.',
    productInfo:
      'Non-greasy, lightweight everyday texture. Prototype studio bottle visual shown.',
    images: [prodDailyMilkLotion, heroMotherBaby, ingredientsBotanicals],
  },
  {
    id: 'pk-shampoo-05',
    slug: 'gentle-cleansing-shampoo',
    name: 'Gentle Cleansing Shampoo',
    category: 'gentle-cleansing',
    categoryLabel: 'Gentle Cleansing',
    isBathCare: true,
    featured: true,
    badge: null,
    size: '300 ml / 10.1 fl oz',
    price: 19.0,
    shortDescription: 'Soft, airy foam with Pumpkin Seed Oil, Rosemary extract & Quinoa Protein.',
    overview:
      'An easy-rinse cleanser formulated to gently cleanse little curls and scalps while keeping fine hair soft, manageable, and fresh.',
    ingredientsNote:
      'Enriched with Pumpkin Seed Oil, Rosemary extract, and Quinoa Protein alongside mild plant-based surfactants.',
    howToUse:
      'Apply a coin-sized amount to wet hair, massage gently into the scalp to build a light lather, and rinse clean with warm water.',
    productInfo:
      'Gentle everyday hair cleanser for ages 3–12 years. Prototype visual shown.',
    images: [prodTearFreeShampoo, bathCollectionBanner],
  },
  {
    id: 'pk-calming-cream-03',
    slug: 'rich-comfort-face-body-cream',
    name: 'Rich Comfort Face & Body Cream',
    category: 'daily-moisturising',
    categoryLabel: 'Daily Moisturising',
    isBathCare: false,
    featured: true,
    badge: null,
    size: '150 ml / 5.0 fl oz',
    price: 24.0,
    shortDescription: 'Cushiony botanical moisture for rosy cheeks, dry elbows, and cosy nights.',
    overview:
      'A velvety barrier-hugging cream created for extra-cosy care on windy mornings and cool evenings.',
    ingredientsNote:
      'Prototype formulation showcase: whipped shea butter, calendula extract, and plant-derived squalane.',
    howToUse:
      'Dab onto cheeks, arms, and dry patches using gentle upward strokes. Reapply as needed throughout the day.',
    productInfo:
      'Rich, non-greasy cream presented in a prototype apothecary jar for demonstration.',
    images: [prodOatCalmingCream, ingredientsBotanicals, heroMotherBaby],
  },
  {
    id: 'pk-baby-oil-04',
    slug: 'chamomile-cuddle-massage-oil',
    name: 'Chamomile Cuddle Massage Oil',
    category: 'baby-essentials',
    categoryLabel: 'Baby Essentials',
    isBathCare: false,
    featured: false,
    badge: null,
    size: '150 ml / 5.0 fl oz',
    price: 20.0,
    shortDescription: 'Silky botanical oil blended for soothing bedtime massage rituals.',
    overview:
      'Crafted to make quiet evening bonding even warmer, this silky oil glides effortlessly during gentle massage.',
    ingredientsNote:
      'Prototype formulation showcase: pumpkin seed oil, sunflower seed oil, jojoba esters, and chamomile flower infusion.',
    howToUse:
      'Warm a few drops in clean hands and massage gently onto arms, legs, and tummy after a warm bath.',
    productInfo:
      'Clear dropper bottle shown is a prototype concept visual.',
    images: [prodChamomileBabyOil, storyParentChild, ingredientsBotanicals],
  },
  {
    id: 'pk-diaper-balm-06',
    slug: 'tender-care-barrier-balm',
    name: 'Tender Care Everyday Balm',
    category: 'baby-essentials',
    categoryLabel: 'Baby Essentials',
    isBathCare: false,
    featured: false,
    badge: null,
    size: '100 ml / 3.4 fl oz',
    price: 17.0,
    shortDescription: 'Breathable botanical balm that cushions delicate skin at every change.',
    overview:
      'A smooth, easy-to-spread balm designed for the nursery table and travel bag alike.',
    ingredientsNote:
      'Prototype formulation showcase: calendula wax, shea butter, and soothing oat lipid complex.',
    howToUse:
      'Apply an even layer to clean, dry skin whenever extra cushioning and comfort are needed.',
    productInfo:
      'Compact travel-ready prototype tube shown for visual demonstration.',
    images: [prodSoothingDiaperBalm, storyParentChild],
  },
  {
    id: 'pk-essentials-kit-07',
    slug: 'first-moments-essentials-pouch',
    name: 'First Moments Essentials Pouch',
    category: 'baby-essentials',
    categoryLabel: 'Baby Essentials',
    isBathCare: false,
    featured: false,
    badge: 'Value Bundle',
    size: '3-Piece Kit',
    price: 48.0,
    shortDescription: 'Our wash, daily lotion, and wooden brush tucked into an organic cotton pouch.',
    overview:
      'Everything parents reach for during morning and evening care, paired with a keepsake drawstring bag.',
    ingredientsNote:
      'Includes prototype Body Wash, Daily Body Lotion, and soft-bristle beechwood brush.',
    howToUse:
      'Follow each product’s gentle daily care steps from bath time through cosy dressing.',
    productInfo:
      'Prototype kit composition displayed for showcase purposes.',
    images: [prodBabyEssentialsKit, prodGentleBodyWash, prodDailyMilkLotion],
  },
  {
    id: 'pk-gift-box-08',
    slug: 'little-love-welcome-gift-set',
    name: 'Little Love Welcome Gift Box',
    category: 'gift-sets',
    categoryLabel: 'Gift Sets',
    isBathCare: false,
    featured: false,
    badge: 'Gift Favourite',
    size: '4-Piece Keepsake Box',
    price: 62.0,
    shortDescription: 'A thoughtful celebration box tied with ribbon for welcoming new little ones.',
    overview:
      'Curated to welcome little arrivals with warmth, combining our gentlest prototype bath and moisturising staples.',
    ingredientsNote:
      'Includes prototype Body Wash, Daily Body Lotion, Rich Comfort Cream, and Chamomile Massage Oil.',
    howToUse:
      'Ready for gifting with a keepsake ribbon box and printed daily routine card.',
    productInfo:
      'Prototype gift packaging displayed for visual reference.',
    images: [prodLittleLoveGiftBox, heroMotherBaby],
  },
];
