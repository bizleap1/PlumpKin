import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Layout from './components/layout/Layout';
import LoadingState from './components/common/LoadingState';

const Home = lazy(() => import('./pages/Home'));
const ShopAll = lazy(() => import('./pages/ShopAll'));
const CollectionPage = lazy(() => import('./pages/CollectionPage'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const IngredientsPage = lazy(() => import('./pages/IngredientsPage'));
const SkincareGuidePage = lazy(() => import('./pages/SkincareGuidePage'));
const ArticleDetailsPage = lazy(() => import('./pages/ArticleDetailsPage'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const FaqsPage = lazy(() => import('./pages/FaqsPage'));
const SearchResultsPage = lazy(() => import('./pages/SearchResultsPage'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const PolicyPage = lazy(() => import('./pages/PolicyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <WishlistProvider>
          <CartProvider>
            <Layout>
              <Suspense fallback={<LoadingState />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<ShopAll />} />
                  <Route path="/collections/:slug" element={<CollectionPage />} />
                  <Route path="/product/:slug" element={<ProductDetails />} />
                  <Route path="/about" element={<AboutUs />} />
                  <Route path="/ingredients" element={<IngredientsPage />} />
                  <Route path="/skincare-guide" element={<SkincareGuidePage />} />
                  <Route path="/skincare-guide/:slug" element={<ArticleDetailsPage />} />
                  <Route path="/contact" element={<ContactUs />} />
                  <Route path="/faqs" element={<FaqsPage />} />
                  <Route path="/search" element={<SearchResultsPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
                  <Route
                    path="/shipping-returns"
                    element={
                      <PolicyPage
                        title="Shipping & Returns"
                        summary="Finalised delivery timelines, regional carrier options, and return policies will be published when PlumpKin launches commercially."
                        sections={[
                          {
                            heading: 'Prototype Notice',
                            body: 'This interactive storefront does not dispatch physical orders or promise delivery timeframes. Shipping selections during checkout are demonstration placeholders.',
                          },
                        ]}
                      />
                    }
                  />
                  <Route
                    path="/privacy-policy"
                    element={
                      <PolicyPage
                        title="Privacy Policy"
                        summary="This frontend prototype keeps your bag and wishlist items locally in your browser via LocalStorage."
                        sections={[
                          {
                            heading: 'Local Browser Storage',
                            body: 'No passwords, payment details, or personal secrets are stored or transmitted to external servers in this prototype.',
                          },
                        ]}
                      />
                    }
                  />
                  <Route
                    path="/terms"
                    element={
                      <PolicyPage
                        title="Terms & Conditions"
                        summary="Formal terms of sale and service will be finalized prior to launching the live PlumpKin backend and payment gateway."
                        sections={[
                          {
                            heading: 'Demonstration Storefront',
                            body: 'All prices, product visuals, and checkout interactions shown here represent an early brand prototype.',
                          },
                        ]}
                      />
                    }
                  />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </Layout>
          </CartProvider>
        </WishlistProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
