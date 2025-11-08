import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Scale } from "lucide-react";

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "الرئيسية" },
    { to: "/about", label: "من نحن" },
    { to: "/services", label: "خدماتنا" },
    { to: "/contact", label: "تواصل معنا" },
  ];

  return (
    <header
      className={`hidden md:block fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isVisible ? "translate-y-[20px] opacity-100" : "translate-y-[-100px] opacity-0"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <nav className="flex items-center justify-center gap-6 lg:gap-12 px-4 lg:px-8 py-4 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
            <Link to="/" className="text-gold hover:text-gold/80 transition-colors">
              <img src="/logo.png" className="w-10 h-10" />
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs lg:text-sm font-medium transition-colors whitespace-nowrap ${
                  location.pathname === link.to ? "text-gold" : "text-white hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
