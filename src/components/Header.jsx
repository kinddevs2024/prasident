import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { Button } from "@material-tailwind/react";
import { useLanguage } from "../context/LanguageContext";
import { getTranslation } from "../data/translations";
import { contactInfo } from "../data/contact";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const controlHeader = () => {
      const currentScrollY = window.scrollY;

      // Always show header at the top of the page
      if (currentScrollY < 10) {
        setIsVisible(true);
      }
      // Hide header when scrolling down, show when scrolling up
      else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlHeader, { passive: true });

    return () => {
      window.removeEventListener("scroll", controlHeader);
    };
  }, [lastScrollY]);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{
        y: isVisible ? 0 : -100,
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
      className="fixed top-0 left-0 right-0 bg-luxury-black border-b border-luxury-gold z-50 shadow-lg h-16 sm:h-20 md:h-[92px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[93px] h-full flex justify-between items-center">
        <Logo
          onClick={closeMobileMenu}
          linkTo="/"
        />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 lg:gap-8 items-center">
          <Link
            to="/"
            className={`text-sm lg:text-base font-medium transition-colors uppercase tracking-wide ${
              isActive("/")
                ? "text-luxury-gold"
                : "text-luxury-white hover:text-luxury-gold"
            }`}
            aria-label="Navigate to Home">
            {getTranslation(language, "nav.home")}
          </Link>
          <Link
            to="/team"
            className={`text-sm lg:text-base font-medium transition-colors ${
              isActive("/team")
                ? "text-luxury-gold"
                : "text-luxury-white hover:text-luxury-gold"
            }`}
            aria-label="Navigate to Our Team">
            {getTranslation(language, "nav.team")}
          </Link>
          <Link
            to="/gallery"
            className={`text-sm lg:text-base font-medium transition-colors ${
              isActive("/gallery")
                ? "text-luxury-gold"
                : "text-luxury-white hover:text-luxury-gold"
            }`}
            aria-label="Navigate to Gallery">
            {getTranslation(language, "nav.gallery")}
          </Link>
          <Link
            to="/delivery"
            className={`text-sm lg:text-base font-medium transition-colors ${
              isActive("/delivery")
                ? "text-luxury-gold"
                : "text-luxury-white hover:text-luxury-gold"
            }`}
            aria-label="Navigate to Delivery">
            {getTranslation(language, "nav.contact")}
          </Link>
          <LanguageSwitcher />
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-luxury-white hover:text-luxury-gold transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu">
          {mobileMenuOpen ? (
            <XMarkIcon className="w-6 h-6" />
          ) : (
            <Bars3Icon className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-luxury-black border-t border-luxury-gold shadow-lg">
            <nav className="flex flex-col px-4 py-4 space-y-4">
              <button
                onClick={() => {
                  closeMobileMenu();
                  navigate("/");
                }}
                className={`text-base font-medium py-2 text-left transition-colors uppercase tracking-wide ${
                  isActive("/")
                    ? "text-luxury-gold"
                    : "text-luxury-white hover:text-luxury-gold"
                }`}>
                {getTranslation(language, "nav.home")}
              </button>
              <button
                onClick={() => {
                  closeMobileMenu();
                  navigate("/team");
                }}
                className={`text-base font-medium py-2 text-left transition-colors ${
                  isActive("/team")
                    ? "text-luxury-gold"
                    : "text-luxury-white hover:text-luxury-gold"
                }`}>
                {getTranslation(language, "nav.team")}
              </button>
              <button
                onClick={() => {
                  closeMobileMenu();
                  navigate("/gallery");
                }}
                className={`text-base font-medium py-2 text-left transition-colors ${
                  isActive("/gallery")
                    ? "text-luxury-gold"
                    : "text-luxury-white hover:text-luxury-gold"
                }`}>
                {getTranslation(language, "nav.gallery")}
              </button>
              <button
                onClick={() => {
                  closeMobileMenu();
                  navigate("/delivery");
                }}
                className={`text-base font-medium py-2 text-left transition-colors ${
                  isActive("/delivery")
                    ? "text-luxury-gold"
                    : "text-luxury-white hover:text-luxury-gold"
                }`}>
                {getTranslation(language, "nav.contact")}
              </button>
              <div className="py-2">
                <LanguageSwitcher />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Header;
