// Wrap user-facing pages with navbar/footer/etc.
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import BackToTop from "../components/common/BackToTop";

const UserLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-base)]">
      <Navbar />
      {/* Top padding compensates for the fixed navbar */}
      <main className="flex-1 pt-16 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default UserLayout;
