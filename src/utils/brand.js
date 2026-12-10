// Brand constants and formatting utilities — PlumpKin Prototype
export const BRAND_CONFIG = {
  name: 'PlumpKin',
  tagline: 'Little skin. Gentle love.',
  announcement: 'A little love for your little ones.',
  prototypeNotice:
    'Prototype storefront — product details, customer stories, and checkout flows are demonstration data ready for custom backend integration.',
};

export function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
