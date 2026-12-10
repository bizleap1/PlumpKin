import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import PlumpkinLogo from '../common/PlumpkinLogo';
import SearchBar from '../common/SearchBar';
import Container from '../common/Container';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const SHOP_PRODUCT_LINKS = [
  { name: 'Body Wash', to: '/product/cloud-soft-body-wash', dotColor: '#60C1E5' },
  { name: 'Cleansing Shampoo', to: '/product/gentle-cleansing-shampoo', dotColor: '#F2E6D5' },
  { name: 'Body Lotion', to: '/product/everyday-pumpkin-body-lotion', dotColor: '#F29F67' },
];

export default function Header() {
  const { itemCount, openDrawer } = useCart();
  const { wishlistCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
    setShopOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(false);
      return undefined;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 70);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShopOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setShopOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navLinkClass = ({ isActive }) =>
    `font-sans text-[16px] font-medium transition-colors duration-brand py-1 border-b-2 ${
      isActive
        ? 'text-warm-cocoa border-warm-pumpkin'
        : 'text-warm-cocoa/85 border-transparent hover:text-warm-cocoa hover:border-soft-apricot'
    }`;

  const headerClasses = isHome
    ? `fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isScrolled || searchOpen
          ? 'bg-warm-cream border-b border-warm-cocoa/10'
          : 'bg-transparent border-b border-transparent'
      }`
    : 'sticky top-0 z-40 bg-warm-cream border-b border-warm-cocoa/10';

  return (
    <header className={headerClasses}>
      {/* Navigation Bar: Warm Cream background, unchanged logo, Warm Cocoa links, Warm Pumpkin active */}
      <Container>
        <div className="flex h-16 sm:h-[72px] items-center justify-between gap-4">
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-btn text-warm-cocoa hover:bg-oat-foam/70"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Original Unchanged PlumpKin Logo */}
          <Link to="/" aria-label="PlumpKin Home" className="shrink-0">
            <PlumpkinLogo className="h-7 sm:h-8 w-auto" />
          </Link>

          {/* Desktop Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setShopOpen((prev) => !prev)}
                aria-expanded={shopOpen}
                aria-haspopup="true"
                className="inline-flex items-center gap-1 font-sans text-[16px] font-medium text-warm-cocoa/85 hover:text-warm-cocoa py-1 border-b-2 border-transparent"
              >
                <span>Shop</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-brand ${
                    shopOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {shopOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-60 rounded-card border border-warm-cocoa/15 bg-warm-cream p-2 shadow-md"
                >
                  <Link
                    to="/shop"
                    role="menuitem"
                    className="block rounded-btn px-3.5 py-2.5 font-sans text-sm font-semibold text-warm-cocoa hover:bg-oat-foam transition-colors"
                  >
                    Shop All Products
                  </Link>
                  <div className="my-1 border-t border-warm-cocoa/10" />
                  {SHOP_PRODUCT_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className="flex items-center justify-between rounded-btn px-3.5 py-2 font-sans text-sm font-medium text-warm-cocoa/85 hover:bg-oat-foam hover:text-warm-cocoa transition-colors"
                    >
                      <span>{item.name}</span>
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-warm-cocoa/15"
                        style={{ backgroundColor: item.dotColor }}
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/ingredients" className={navLinkClass}>
              Ingredients
            </NavLink>
            <NavLink to="/skincare-guide" className={navLinkClass}>
              Skincare Guide
            </NavLink>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle product search"
              aria-expanded={searchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-btn text-warm-cocoa hover:bg-oat-foam/70 transition-colors"
            >
              <Search className="h-[19px] w-[19px]" aria-hidden="true" />
            </button>

            <Link
              to="/login"
              aria-label="Account login"
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-btn text-warm-cocoa hover:bg-oat-foam/70 transition-colors"
            >
              <User className="h-[19px] w-[19px]" aria-hidden="true" />
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-btn text-warm-cocoa hover:bg-oat-foam/70 transition-colors"
            >
              <Heart className="h-[19px] w-[19px]" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-warm-pumpkin px-1 font-sans text-[10px] font-bold text-warm-cocoa">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping bag (${itemCount} items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-btn text-warm-cocoa hover:bg-oat-foam/70 transition-colors"
            >
              <ShoppingBag className="h-[19px] w-[19px]" aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-natural-green px-1 font-sans text-[10px] font-bold text-warm-cream">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-warm-cocoa/10 py-3">
            <SearchBar
              autoFocus
              onSearch={undefined}
              className="max-w-xl mx-auto"
              placeholder="Search washes, lotions, oils, gift sets..."
            />
          </div>
        )}
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-warm-cocoa/35 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-full max-w-xs bg-warm-cream h-full overflow-y-auto p-6 flex flex-col justify-between border-r border-warm-cocoa/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-warm-cocoa/10">
                <PlumpkinLogo className="h-7 w-auto" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-btn text-warm-cocoa hover:bg-oat-foam"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <SearchBar
                  onSearch={(q) => {
                    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
                  }}
                />
              </div>

              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile links">
                <Link
                  to="/"
                  className="rounded-btn px-3 py-2.5 font-sans text-base font-bold text-warm-cocoa hover:bg-oat-foam"
                >
                  Home
                </Link>
                <Link
                  to="/shop"
                  className="rounded-btn px-3 py-2.5 font-sans text-base font-semibold text-warm-cocoa hover:bg-oat-foam"
                >
                  Shop All Products
                </Link>
                <div className="pl-3 flex flex-col gap-0.5 border-l border-warm-cocoa/15 ml-3 my-1">
                  {SHOP_PRODUCT_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="rounded-btn px-3 py-2 font-sans text-sm font-medium text-warm-cocoa/85 hover:bg-oat-foam"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/about"
                  className="rounded-btn px-3 py-2.5 font-sans text-base font-bold text-warm-cocoa hover:bg-oat-foam"
                >
                  About Us
                </Link>
                <Link
                  to="/ingredients"
                  className="rounded-btn px-3 py-2.5 font-sans text-base font-bold text-warm-cocoa hover:bg-oat-foam"
                >
                  Ingredients
                </Link>
                <Link
                  to="/skincare-guide"
                  className="rounded-btn px-3 py-2.5 font-sans text-base font-bold text-warm-cocoa hover:bg-oat-foam"
                >
                  Skincare Guide
                </Link>
                <Link
                  to="/faqs"
                  className="rounded-btn px-3 py-2.5 font-sans text-base font-bold text-warm-cocoa hover:bg-oat-foam"
                >
                  FAQs
                </Link>
                <Link
                  to="/contact"
                  className="rounded-btn px-3 py-2.5 font-sans text-base font-bold text-warm-cocoa hover:bg-oat-foam"
                >
                  Contact Us
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-warm-cocoa/10 flex flex-col gap-2">
              <Link
                to="/login"
                className="flex items-center gap-2 rounded-btn px-3 py-2.5 font-sans text-sm font-bold text-warm-cocoa hover:bg-oat-foam"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>Parent Account (Demo)</span>
              </Link>
              <Link
                to="/wishlist"
                className="flex items-center gap-2 rounded-btn px-3 py-2.5 font-sans text-sm font-bold text-warm-cocoa hover:bg-oat-foam"
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                <span>Saved Wishlist ({wishlistCount})</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
