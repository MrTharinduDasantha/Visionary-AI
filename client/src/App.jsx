// Root component. Wires routing, layouts, route guards, and kicks off the initial "load current user" call on mount.

import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";

import { loadCurrentUser } from "./app/features/authSlice";

// Layouts
import UserLayout from "./layout/UserLayout";
import AdminLayout from "./layout/AdminLayout";

// Common
import ScrollToTop from "./components/common/ScrollToTop";
import ProtectedRoute from "./components/common/ProtectedRoute";
import AdminProtectedRoute from "./components/common/AdminProtectedRoute";

// ─── User pages ─────────────────────────────────────────────
import HomePage from "./pages/user/HomePage";
import ShowcasePage from "./pages/user/ShowcasePage";
import PricingPage from "./pages/user/PricingPage";
import CommunityPage from "./pages/user/CommunityPage";
import CommunityDetailPage from "./pages/user/CommunityDetailPage";
import AboutPage from "./pages/user/AboutPage";
import ContactPage from "./pages/user/ContactPage";

import LoginPage from "./pages/user/LoginPage";
import RegisterPage from "./pages/user/RegisterPage";
import ForgotPasswordPage from "./pages/user/ForgotPasswordPage";
import OtpVerifyPage from "./pages/user/OtpVerifyPage";
import ResetPasswordPage from "./pages/user/ResetPasswordPage";

import ProfilePage from "./pages/user/ProfilePage";
import GeneratePage from "./pages/user/GeneratePage";
import GalleryPage from "./pages/user/GalleryPage";
import ImageDetailPage from "./pages/user/ImageDetailPage";
import EditImagePage from "./pages/user/EditImagePage";
import VariationsPage from "./pages/user/VariationsPage";
import HistoryPage from "./pages/user/HistoryPage";

import CreditsPage from "./pages/user/CreditsPage";
import PurchaseHistoryPage from "./pages/user/PurchaseHistoryPage";
import CheckoutPage from "./pages/user/CheckoutPage";
import PaymentSuccessPage from "./pages/user/PaymentSuccessPage";
import PaymentFailurePage from "./pages/user/PaymentFailurePage";

// ─── Admin pages ────────────────────────────────────────────
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import DashboardPage from "./pages/admin/DashboardPage";
import UsersPage from "./pages/admin/UsersPage";
import UserDetailPage from "./pages/admin/UserDetailPage";
import AiConfigPage from "./pages/admin/AiConfigPage";
import AdminPricingPage from "./pages/admin/PricingPage";
import PackagesPage from "./pages/admin/PackagesPage";
import ModerationPage from "./pages/admin/ModerationPage";
import AdminPaymentsPage from "./pages/admin/PaymentsPage";
import SettingsPage from "./pages/admin/SettingsPage";
import NotFoundPage from "./pages/admin/NotFoundPage";

const App = () => {
  const dispatch = useDispatch();

  // On first load, try to resolve the current session via /auth/me cookie.
  // This populates Redux's auth state before any protected route renders.
  useEffect(() => {
    dispatch(loadCurrentUser());
  }, [dispatch]);

  return (
    <>
      {/* Scroll-to-top on every route change */}
      <ScrollToTop />

      <Routes>
        {/* ──────────────────────────────────────────────────
            Standalone routes (no layout)
        ────────────────────────────────────────────────── */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* ──────────────────────────────────────────────────
            User layout (navbar + footer)
        ────────────────────────────────────────────────── */}
        <Route element={<UserLayout />}>
          {/* Public */}
          <Route index element={<HomePage />} />
          <Route path="showcase" element={<ShowcasePage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="community/:postId" element={<CommunityDetailPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />

          {/* Auth */}
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="verify-otp" element={<OtpVerifyPage />} />
          <Route path="reset-password" element={<ResetPasswordPage />} />

          {/* Stripe redirect targets — public so they work after the
              browser comes back from checkout */}
          <Route path="payment/success" element={<PaymentSuccessPage />} />
          <Route path="payment/failure" element={<PaymentFailurePage />} />

          {/* Authenticated user pages */}
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="generate"
            element={
              <ProtectedRoute>
                <GeneratePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="gallery"
            element={
              <ProtectedRoute>
                <GalleryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="gallery/:id"
            element={
              <ProtectedRoute>
                <ImageDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="edit/:id"
            element={
              <ProtectedRoute>
                <EditImagePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="variations"
            element={
              <ProtectedRoute>
                <VariationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="variations/:sourceId"
            element={
              <ProtectedRoute>
                <VariationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="history"
            element={
              <ProtectedRoute>
                <HistoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="credits"
            element={
              <ProtectedRoute>
                <CreditsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="purchases"
            element={
              <ProtectedRoute>
                <PurchaseHistoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="checkout"
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* ──────────────────────────────────────────────────
            Admin layout (sidebar + top bar)
        ────────────────────────────────────────────────── */}
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="users/:id" element={<UserDetailPage />} />
          <Route path="ai-config" element={<AiConfigPage />} />
          <Route path="pricing" element={<AdminPricingPage />} />
          <Route path="packages" element={<PackagesPage />} />
          <Route path="moderation" element={<ModerationPage />} />
          <Route path="payments" element={<AdminPaymentsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* ──────────────────────────────────────────────────
            404 catch-all (wrapped in user layout)
        ────────────────────────────────────────────────── */}
        <Route element={<UserLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
