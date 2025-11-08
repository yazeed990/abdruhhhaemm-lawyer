import { Link, useLocation } from "react-router-dom";
import { Home, Briefcase, User, MessageCircle, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    { to: "/", label: "الرئيسية", icon: Home },
    { to: "/services", label: "الخدمات", icon: Briefcase },
    { to: "/about", label: "من نحن", icon: User },
    { to: "/contact", label: "اتصل بنا", icon: Phone },
  ];

  const handleWhatsAppClick = () => {
    const message = "السلام عليكم، أرغب في الاستفسار عن الخدمات القانونية";
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "966535500011";
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-t border-white/10">
      <div className="flex items-center justify-around px-2 py-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                isActive
                  ? "text-gold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "scale-110" : ""}`} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}

        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppClick}
          className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-white/60 hover:text-[#25D366] transition-all"
        >
          <FaWhatsapp className="w-5 h-5" />
          <span className="text-[10px] font-medium">واتساب</span>
        </button>
      </div>
    </nav>
  );
};

export default MobileNav;
