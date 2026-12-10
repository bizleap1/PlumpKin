import guideRoutine from '../assets/images/guide-everyday-routine.webp';
import guideBath from '../assets/images/guide-bath-time.webp';
import guideMoisturising from '../assets/images/guide-moisturising-care.webp';
import ingredientsBotanicals from '../assets/images/ingredients-botanicals.webp';

export const INGREDIENTS = [
  {
    id: 'pumpkin-seed-oil',
    name: 'Pumpkin Seed Oil',
    origin: 'Signature botanical oil',
    description:
      'At the heart of our routines—rich in nourishing fatty acids to help keep little skin soft, supple, and comfortable.',
    usedIn: 'Body Wash, Body Lotion, Cleansing Shampoo',
  },
  {
    id: 'squalane-ceramides',
    name: 'Squalane & Ceramides',
    origin: 'Skin-cushioning lipids',
    description:
      'Lightweight, comforting moisture helpers chosen to support soft skin feel after warm baths without heaviness.',
    usedIn: 'Body Wash, Daily Body Lotion',
  },
  {
    id: 'seabuckthorn-provitamin-b5',
    name: 'Seabuckthorn & Pro-Vitamin B5',
    origin: 'Nurturing plant & vitamin blend',
    description:
      'Selected for gentle hydration and smooth everyday comfort across active, playful childhood days.',
    usedIn: 'Body Wash, Daily Body Lotion',
  },
  {
    id: 'rosemary-quinoa',
    name: 'Rosemary & Quinoa Protein',
    origin: 'Hair & scalp care',
    description:
      'Mild botanical care tailored to keep fine hair soft, easy to comb, and naturally fresh after bath time.',
    usedIn: 'Gentle Cleansing Shampoo',
  },
];

export const SKINCARE_ARTICLES = [
  {
    id: 'gentle-everyday-routine',
    slug: 'creating-a-gentle-everyday-skincare-routine',
    title: 'Creating a gentle everyday skincare routine',
    category: 'Daily Rituals',
    readTime: '4 min read',
    mascotPose: 'lotion',
    excerpt:
      'Simple, unhurried steps to turn morning dressing and bedtime wind-down into comforting moments together.',
    image: guideRoutine,
    sections: [
      {
        heading: 'Keep the routine simple and consistent',
        body: 'Little skin rarely needs a complicated shelf of bottles. A mild wash during warm baths, a soft cotton pat-dry, and a lightweight lotion while skin is still slightly damp form a calm, reliable rhythm.',
      },
      {
        heading: 'Follow temperature and touch',
        body: 'Check bath water with your wrist so it feels comfortably warm rather than hot, and warm lotion between your palms first so the first touch feels soothing rather than startling.',
      },
      {
        heading: 'Make space for quiet connection',
        body: 'Slow strokes down arms and tiny feet help signal that the day is winding down—turning ordinary skincare into one of the sweetest pauses in a parent’s evening.',
      },
    ],
  },
  {
    id: 'making-bath-time-enjoyable',
    slug: 'making-bath-time-enjoyable',
    title: 'Making bath time enjoyable',
    category: 'Bath Care',
    readTime: '3 min read',
    mascotPose: 'bath',
    excerpt:
      'How warm water, airy bubbles, and calm preparation help hesitant little bathers look forward to splash time.',
    image: guideBath,
    sections: [
      {
        heading: 'Prepare everything within arm’s reach',
        body: 'Lay out a warm hooded towel, fresh pyjamas, and your gentle wash before turning on the tap. When everything is ready, your full attention stays with your child.',
      },
      {
        heading: 'Gentle pours and playful bubbles',
        body: 'Using a soft cup to pour water slowly over shoulders keeps water away from eyes while letting little ones play with gentle bubbles at their own pace.',
      },
      {
        heading: 'Wrap up in warmth right away',
        body: 'Lifting your little one straight into a soft waffle towel keeps them snug and turns the transition out of the tub into a cosy cuddle.',
      },
    ],
  },
  {
    id: 'understanding-everyday-moisturising',
    slug: 'understanding-everyday-moisturising',
    title: 'Understanding everyday moisturising',
    category: 'Hydration Care',
    readTime: '4 min read',
    mascotPose: 'shampoo',
    excerpt:
      'Choosing between light daily lotions and richer creams as seasons, indoor heating, and outdoor play change.',
    image: guideMoisturising,
    sections: [
      {
        heading: 'Lock in comfort after bathing',
        body: 'Applying a breathable lotion within a few minutes of patting dry helps hold onto post-bath softness without feeling heavy under cotton sleepwear.',
      },
      {
        heading: 'Layering richer creams for breezy days',
        body: 'When outdoor wind or cool air leaves cheeks and hands feeling extra thirsty, a slightly richer botanical cream offers a comforting cushion.',
      },
      {
        heading: 'Observe what feels right for your child',
        body: 'Every child’s skin responds differently across seasons. Paying attention to softness after morning and evening routines helps you keep care light and thoughtful.',
      },
    ],
  },
];

// Clearly marked demonstration testimonials — no fabricated verified customer identities or ratings
export const DEMO_TESTIMONIALS = [
  {
    id: 'demo-quote-1',
    quote:
      '“Bath time used to feel rushed at the end of a long day. Having a calm, gentle routine makes those ten minutes feel like our favourite quiet pause together.”',
    attribution: 'Demo Parent Reflection — Prototype Showcase',
    context: 'Evening Bath & Lotion Routine',
  },
  {
    id: 'demo-quote-2',
    quote:
      '“I love how soft and uncluttered everything feels—from the warm textures to the simple steps that don’t overwhelm a busy nursery shelf.”',
    attribution: 'Demo Parent Reflection — Prototype Showcase',
    context: 'Everyday Moisturising Care',
  },
  {
    id: 'demo-quote-3',
    quote:
      '“The gift box made such a thoughtful welcome present for our friends’ new arrival—warm, understated, and genuinely useful from week one.”',
    attribution: 'Demo Parent Reflection — Prototype Showcase',
    context: 'Little Love Welcome Gift Box',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'Are the products shown on this website ready for purchase?',
    answer:
      'This website is currently an interactive PlumpKin e-commerce prototype. Product details, pricing, cart, wishlist, and checkout flows demonstrate the intended shopping experience ahead of backend and payment integration.',
  },
  {
    id: 'faq-2',
    question: 'What ages are PlumpKin products designed for?',
    answer:
      'PlumpKin is thoughtfully crafted for children and families, including our core 3–12 years daily bath and lotion essentials and gentle nursery care prototypes.',
  },
  {
    id: 'faq-3',
    question: 'How should I choose between the Daily Body Lotion and Rich Comfort Cream?',
    answer:
      'Daily Body Lotion has a non-greasy, lightweight texture ideal for full-body use after warm baths, while Rich Comfort Cream offers a thicker, cushiony feel suited to rosy cheeks, elbows, and cooler weather.',
  },
  {
    id: 'faq-4',
    question: 'How are cart and wishlist items saved in this prototype?',
    answer:
      'Your selected bag items and saved wishlist favourites are persisted locally in your browser via LocalStorage so they stay intact as you explore pages. No sensitive personal or payment details are stored.',
  },
  {
    id: 'faq-5',
    question: 'Where can I learn more about the ingredients you highlight?',
    answer:
      'Visit our Ingredients page for an overview of the botanical inspirations we feature in this prototype. Finalised ingredient disclosures and packaging specifications will accompany the full commercial launch.',
  },
];

export { ingredientsBotanicals };
