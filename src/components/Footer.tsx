import { Link } from "react-router-dom";
import { Scale, MapPin, Phone, Mail, Clock, Twitter, Linkedin, Instagram } from "lucide-react";
import { FaSnapchat } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white border-t border-gold/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-gold mb-4">
              <img src="/logo.png" className="w-12 h-12" />
              <div className="text-right">
                <div className="text-lg font-bold">عبدالرحيم الشهراني</div>
                <div className="text-xs text-gold/80">محامي وموثق معتمد</div>
              </div>
            </Link>
            <p className="text-sm text-white/80 leading-relaxed">
              مكتب محاماة وتوثيق معتمد في أبها - عضو الهيئة السعودية للمحامين - ترخيص وزارة العدل رقم 41413 - نقدم استشارات قانونية متميزة وخدمات توثيق احترافية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-white/80 hover:text-gold transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-white/80 hover:text-gold transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-white/80 hover:text-gold transition-colors">
                  خدماتنا
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm text-white/80 hover:text-gold transition-colors">
                  المدونة القانونية
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-white/80 hover:text-gold transition-colors">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-gold mb-4">معلومات التواصل</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/80">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span>طريق الملك عبدالعزيز، العرين<br />أبها 62524، المملكة العربية السعودية</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/80">
                <Phone className="w-5 h-5 text-gold" />
                <a href="tel:+966535500011" className="hover:text-gold transition-colors" dir="ltr">
                  +966 53 550 0011
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/80">
                <Mail className="w-5 h-5 text-gold" />
                <span className="text-white/60 text-xs">للتواصل عبر الهاتف أو واتساب</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/80">
                <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span>السبت - الخميس: 9:00 ص - 10:00 م<br />الجمعة: مغلق</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gold/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/60">
            © {currentYear} مكتب المحامي عبدالرحيم الشهراني. جميع الحقوق محفوظة
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-white/60">تابعنا على:</span>
            <a
              href="https://www.twitter.com/lawyer_kasb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-gold transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://www.youtube.com/@lawyer-kasb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-gold transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a
              href="https://snapchat.com/add/fas2266"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-gold transition-colors"
              aria-label="Snapchat"
            >
              <FaSnapchat/>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
