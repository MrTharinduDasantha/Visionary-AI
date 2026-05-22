import { Link } from "react-router-dom";
import {
  FaTwitter,
  FaInstagram,
  FaDiscord,
  FaGithub,
  FaYoutube,
} from "react-icons/fa";
import logo from "../../assets/logo.png";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-[var(--color-border-soft)] bg-[var(--color-bg-deep)]">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[var(--color-violet-glow)]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/">
              <img src={logo} alt="Visionary AI" className="h-10" />
            </Link>
            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mt-6 mb-6 max-w-sm">
              Where imagination becomes image. Generate stunning AI artwork from
              a single prompt — variations, inpainting, upscaling, and more.
            </p>
            <div className="flex items-center gap-3">
              <SocialIcon icon={<FaTwitter />} href="#" />
              <SocialIcon icon={<FaInstagram />} href="#" />
              <SocialIcon icon={<FaDiscord />} href="#" />
              <SocialIcon icon={<FaYoutube />} href="#" />
              <SocialIcon icon={<FaGithub />} href="#" />
            </div>
          </div>

          {/* Product */}
          <FooterColumn
            title="Product"
            links={[
              { to: "/generate", label: "Generate" },
              { to: "/showcase", label: "Showcase" },
              { to: "/community", label: "Community" },
              { to: "/pricing", label: "Pricing" },
            ]}
          />

          {/* Company */}
          <FooterColumn
            title="Company"
            links={[
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
              { to: "#", label: "Privacy Policy" },
              { to: "#", label: "Terms of Service" },
            ]}
          />

          {/* Support */}
          <FooterColumn
            title="Support"
            links={[
              { to: "#", label: "Help Center" },
              { to: "#", label: "API Status" },
              { to: "#", label: "Bug Report" },
              { to: "#", label: "Feedback" },
            ]}
          />
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-border-soft)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--color-text-dim)]">
            © {year} Visionary AI. All rights reserved.
          </p>
          <p className="text-xs text-[var(--color-text-dim)]">
            Crafted with ✨ by the Visionary team
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterColumn = ({ title, links }) => (
  <div>
    <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
      {title}
    </h4>
    <ul className="space-y-2.5">
      {links.map((l) => (
        <li key={l.label}>
          <Link
            to={l.to}
            className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-violet-glow)] transition-colors"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon = ({ icon, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--color-border-soft)] text-[var(--color-text-muted)] hover:border-[var(--color-violet-glow)] hover:text-[var(--color-violet-glow)] transition-all"
  >
    {icon}
  </a>
);

export default Footer;
