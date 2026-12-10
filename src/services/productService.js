// Service layer ready for future custom backend API integration
import { PRODUCTS, CATEGORIES } from '../data/products';
import { INGREDIENTS, SKINCARE_ARTICLES, FAQS, DEMO_TESTIMONIALS } from '../data/content';

export const productService = {
  getAllProducts() {
    return PRODUCTS;
  },

  getFeaturedProducts() {
    return PRODUCTS.filter((p) => p.featured);
  },

  getProductBySlug(slug) {
    return PRODUCTS.find((p) => p.slug === slug) || null;
  },

  getRelatedProducts(product, limit = 4) {
    if (!product) return PRODUCTS.slice(0, limit);
    const sameCategory = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const others = PRODUCTS.filter(
      (p) => p.category !== product.category && p.id !== product.id
    );
    return [...sameCategory, ...others].slice(0, limit);
  },

  getCategories() {
    return CATEGORIES;
  },

  getCategoryBySlug(slug) {
    return CATEGORIES.find((c) => c.slug === slug) || null;
  },

  filterAndSortProducts({
    category = 'all',
    maxPrice = Infinity,
    minPrice = 0,
    search = '',
    sort = 'featured',
  } = {}) {
    const query = search.trim().toLowerCase();
    let list = PRODUCTS.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      const matchesPrice = item.price >= minPrice && item.price <= maxPrice;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesPrice && matchesQuery;
    });

    if (sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  },
};

export const contentService = {
  getIngredients() {
    return INGREDIENTS;
  },
  getArticles() {
    return SKINCARE_ARTICLES;
  },
  getArticleBySlug(slug) {
    return SKINCARE_ARTICLES.find((a) => a.slug === slug) || null;
  },
  getFaqs() {
    return FAQS;
  },
  getDemoTestimonials() {
    return DEMO_TESTIMONIALS;
  },
};
