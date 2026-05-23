import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

// Layout
import AnnouncementBar from "./components/layout/AnnouncementBar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import MobileMenu from "./components/layout/MobileMenu";

// Modals
import AgeGateModal from "./components/modals/AgeGateModal";
import SearchModal from "./components/modals/SearchModal";
import QuickAddModal from "./components/modals/QuickAddModal";
import CartDrawer from "./components/cart/CartDrawer";
import NewsletterPopup from "./components/modals/NewsletterPopup";

// Pages
const Home = lazy(() => import("./pages/Home"));
const Shop = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Search = lazy(() => import("./pages/Search"));
const Track = lazy(() => import("./pages/Track"));

// Account
const Login = lazy(() => import("./pages/account/Login"));
const Register = lazy(() => import("./pages/account/Register"));
const Dashboard = lazy(() => import("./pages/account/Dashboard"));
const OrderDetail = lazy(() => import("./pages/account/OrderDetail"));

// Policies
const PolicyPage = lazy(() => import("./pages/policies/PolicyPage"));
const StaticPage = lazy(() => import("./pages/policies/StaticPage"));

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-bluum-bg">
      <ScrollToTop />

      {/* Global Modals */}
      <AgeGateModal />
      <SearchModal />
      <QuickAddModal />
      <CartDrawer />
      <MobileMenu />
      <NewsletterPopup />

      {/* Layout */}
      <AnnouncementBar />
      <Navbar />

      {/* Main Content */}
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center">
              <p className="text-sm tracking-[0.18em] uppercase text-bluum-text-secondary">
                Loading...
              </p>
            </div>
          }
        >
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/search" element={<Search />} />
            <Route path="/track" element={<Track />} />

            {/* Cart & Checkout */}
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />

            {/* Account */}
            <Route path="/account/login" element={<Login />} />
            <Route path="/account/register" element={<Register />} />
            <Route path="/account" element={<Dashboard />} />
            <Route path="/account/orders/:id" element={<OrderDetail />} />

            {/* Policies */}
            <Route path="/policies/:type" element={<PolicyPage />} />
            <Route
              path="/privacy-choices"
              element={<Navigate to="/policies/privacy-policy" replace />}
            />
            <Route
              path="/pages/waiver"
              element={<StaticPage type="waiver" />}
            />
            <Route
              path="/pages/indemnity-waiver"
              element={<StaticPage type="waiver" />}
            />
            <Route
              path="/pages/payment-policy"
              element={<StaticPage type="payment-policy" />}
            />
            <Route
              path="/pages/payment-billing-policy"
              element={<StaticPage type="payment-policy" />}
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="min-h-[60vh] flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold text-bluum-text mb-4">
                      404
                    </h1>
                    <p className="text-bluum-text-secondary mb-6">
                      Page not found
                    </p>
                    <a
                      href="/"
                      className="px-6 py-3 rounded-bluum bg-bluum-text text-white text-sm font-medium hover:bg-bluum-accent-hover transition-colors"
                    >
                      Go Home
                    </a>
                  </div>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
