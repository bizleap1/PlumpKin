import { Link } from 'react-router-dom';
import Container from '../common/Container';
import PlumpkinLogo from '../common/PlumpkinLogo';
import Newsletter from '../common/Newsletter';
import { CATEGORIES } from '../../data/products';

const ESSENTIAL_LINKS = [
  { name: 'Body Wash', to: '/product/cloud-soft-body-wash' },
  { name: 'Cleansing Shampoo', to: '/product/gentle-cleansing-shampoo' },
  { name: 'Body Lotion', to: '/product/everyday-pumpkin-body-lotion' },
];

export default function Footer() {
  return (
    <footer className="bg-oat-foam border-t border-warm-cocoa/15 text-warm-cocoa">
      <Container>
        {/* Cohesive Closing Band: Newsletter + Footer */}
        <Newsletter embedded />

        <div className="py-12 sm:py-14 grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column with unchanged original logo */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" aria-label="PlumpKin Home" className="inline-block">
              <PlumpkinLogo className="h-8 w-auto" />
            </Link>
            <p className="font-sans text-[15px] leading-relaxed text-warm-cocoa/85 max-w-xs">
              Little skin. Gentle love. Thoughtful children&apos;s skincare designed around calm
              everyday rituals and warm parent-child moments.
            </p>
            <p className="font-sans text-xs text-warm-cocoa/70 max-w-xs">
              Interactive prototype storefront — ready for custom backend and catalogue integration.
            </p>
          </div>

          {/* Products & Collections */}
          <div className="md:col-span-3">
            <h3 className="font-display text-base font-semibold text-warm-cocoa mb-4">Products</h3>
            <ul className="space-y-2.5 font-sans text-sm font-normal text-warm-cocoa/85">
              <li>
                <Link to="/shop" className="hover:text-warm-pumpkin transition-colors">
                  Shop All
                </Link>
              </li>
              {ESSENTIAL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-warm-pumpkin transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
              {CATEGORIES.slice(3).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/collections/${cat.slug}`}
                    className="hover:text-warm-pumpkin transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-2">
            <h3 className="font-display text-base font-semibold text-warm-cocoa mb-4">Explore</h3>
            <ul className="space-y-2.5 font-sans text-sm font-normal text-warm-cocoa/85">
              <li>
                <Link to="/about" className="hover:text-warm-pumpkin transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/ingredients" className="hover:text-warm-pumpkin transition-colors">
                  Ingredients
                </Link>
              </li>
              <li>
                <Link to="/skincare-guide" className="hover:text-warm-pumpkin transition-colors">
                  Skincare Guide
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-warm-pumpkin transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-warm-pumpkin transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Care & Policies */}
          <div className="md:col-span-3">
            <h3 className="font-display text-base font-semibold text-warm-cocoa mb-4">
              Care &amp; Policies
            </h3>
            <ul className="space-y-2.5 font-sans text-sm font-normal text-warm-cocoa/85">
              <li>
                <Link to="/shipping-returns" className="hover:text-warm-pumpkin transition-colors">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-warm-pumpkin transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-warm-pumpkin transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-warm-cocoa/10">
              <p className="font-sans text-xs font-bold uppercase tracking-wider text-warm-cocoa/70 mb-1.5">
                Community Channels
              </p>
              <p className="font-sans text-xs text-warm-cocoa/75">
                Approved social media links will be connected upon commercial launch.
              </p>
            </div>
          </div>
        </div>

        <div className="py-5 border-t border-warm-cocoa/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-sans text-xs text-warm-cocoa/75">
          <p>&copy; {new Date().getFullYear()} PlumpKin. All rights reserved (Prototype Build).</p>
          <p>Little skin. Gentle love.</p>
        </div>
      </Container>
    </footer>
  );
}
