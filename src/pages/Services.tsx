import { useState } from "react";
import {
  Briefcase,
  FileText,
  Handshake,
  Gavel,
  Lightbulb,
  FileCheck,
  CheckCircle,
  MessageCircle,
  FileSignature,
} from "lucide-react";

const Services = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const handleWhatsAppClick = (serviceTitle: string) => {
    const message = `السلام عليكم،

أرغب في الحصول على استشارة قانونية حول:
*${serviceTitle}*

أرجو التواصل معي في أقرب وقت ممكن.

شكراً لكم`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "966535500011";
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank"
    );
  };

  const services = [
    {
      icon: Lightbulb,
      title: "الاستشارات القانونية",
      description: "استشارات قانونية متخصصة ومدروسة بعناية",
      features: [
        "استشارات قانونية فورية ومتخصصة",
        "دراسة الحالات القانونية المعقدة",
        "تقديم الآراء القانونية المكتوبة",
        "المتابعة المستمرة للتطورات القانونية",
      ],
      color: "from-gold/20 to-gold/5",
      image: "/work/consultaion.png",
    },
    {
      icon: FileSignature,
      title: "خدمات التوثيق",
      description: "خدمات توثيق معتمدة وموثوقة",
      features: [
        "توثيق العقود والاتفاقيات",
        "توثيق الوكالات والتصديقات",
        "إفرغات عقارية",
        "توثيق المستندات الرسمية",
      ],
      color: "from-blue-500/20 to-blue-500/5",
      image: "/work/documnts.png",
    },
    {
      icon: Briefcase,
      title: "القانون التجاري والشركات",
      description: "خدمات قانونية شاملة للشركات والأعمال التجارية",
      features: [
        "تأسيس الشركات بمختلف أنواعها",
        "إعداد ومراجعة العقود التجارية",
        "حل النزاعات التجارية",
        "الاستشارات للعمليات التجارية",
      ],
      color: "from-purple-500/20 to-purple-500/5",
      image: "/work/companies.png",
    },
    {
      icon: FileText,
      title: "قضايا الميراث والوصايا",
      description: "متخصصون في المواريث وفقاً للشريعة الإسلامية",
      features: [
        "حصر وتوزيع التركات شرعياً",
        "إعداد الوصايا والوقفيات",
        "حل النزاعات العائلية",
        "تمثيل الورثة أمام المحاكم",
      ],
      color: "from-green-500/20 to-green-500/5",
      image: "/work/family-with-lawyer.png",
    },
    {
      icon: Handshake,
      title: "العقود والاتفاقيات",
      description: "صياغة ومراجعة العقود القانونية",
      features: [
        "صياغة العقود التجارية والمدنية",
        "مراجعة وتدقيق الاتفاقيات",
        "التفاوض على شروط العقود",
        "حل النزاعات الناشئة عن العقود",
      ],
      color: "from-orange-500/20 to-orange-500/5",
      image: "/work/agreements.png",
    },
    {
      icon: Gavel,
      title: "التقاضي والمرافعات",
      description: "تمثيل قانوني قوي أمام المحاكم",
      features: [
        "التمثيل أمام المحاكم",
        "إعداد المذكرات والدفوع",
        "المرافعة في القضايا المختلفة",
        "متابعة القضايا حتى الأحكام النهائية",
      ],
      color: "from-red-500/20 to-red-500/5",
      image: "/work/defending-in-cort.png",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20">
        <div className="container mx-auto px-4 text-center">
          <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block">
            خدماتنا
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6">
            الخدمات القانونية والتوثيقية
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed px-4">
            حلول قانونية متكاملة تلبي جميع احتياجاتك بخبرة وكفاءة عالية
          </p>
        </div>
      </section>

      {/* Flip Cards Grid */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="group h-[350px] md:h-[400px] perspective-1000"
                onMouseEnter={() => setFlippedCard(index)}
                onMouseLeave={() => setFlippedCard(null)}
                onClick={() =>
                  setFlippedCard(flippedCard === index ? null : index)
                }
              >
                <div
                  className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
                    flippedCard === index ? "rotate-y-180" : ""
                  }`}
                >
                  {/* === FRONT OF CARD === */}
                  <div
                    className={`absolute w-full h-full backface-hidden rounded-2xl border border-white/10 overflow-hidden`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${service.image})` }}
                    />
                    <div
                      className={`relative w-full h-full bg-gradient-to-br ${service.color} bg-black/40 p-6 md:p-8 flex flex-col items-center justify-center text-center`}
                    >
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-gold/10 rounded-full flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                        <service.icon className="w-8 h-8 md:w-10 md:h-10 text-gold" />
                      </div>
                      <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-3 md:mb-4">
                        {service.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed text-sm md:text-base">
                        {service.description}
                      </p>
                      <div className="mt-4 md:mt-6 text-gold text-xs md:text-sm animate-pulse">
                        اضغط أو مرر للمزيد
                      </div>
                    </div>
                  </div>

                  {/* === BACK OF CARD === */}
                  <div
                    className={`absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl border border-gold/20 overflow-hidden`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${service.image})` }}
                    />
                    <div
                      className={`relative w-full h-full bg-gradient-to-br ${service.color} bg-black/70 p-4 md:p-6 flex flex-col justify-between`}
                    >
                      <div>
                        <h4 className="font-bold text-gold mb-3 md:mb-4 flex items-center gap-2 justify-center text-base md:text-lg">
                          <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
                          <span>ما نقدمه</span>
                        </h4>
                        <ul className="space-y-1.5 md:space-y-2 text-right mb-3 md:mb-4">
                          {service.features.map((feature, fIndex) => (
                            <li
                              key={fIndex}
                              className="flex items-start gap-2 text-white/80 text-xs md:text-sm"
                            >
                              <span className="text-gold mt-1 flex-shrink-0">
                                •
                              </span>
                              <span className="flex-1">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        onClick={() => handleWhatsAppClick(service.title)}
                        className="w-full bg-gold hover:bg-gold/90 text-black font-bold py-2.5 md:py-3 px-4 md:px-6 rounded-lg transition-all hover:scale-105 flex items-center justify-center gap-2 text-sm md:text-base"
                      >
                        <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
                        احجز عبر واتساب
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-gold via-gold/95 to-gold/90">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 md:mb-6 px-4">
            جاهزون لمساعدتك
          </h2>
          <p className="text-base md:text-lg lg:text-2xl text-black/80 mb-8 md:mb-10 max-w-2xl mx-auto px-4">
            احصل على استشارة قانونية مجانية عبر واتساب الآن
          </p>
          <button
            onClick={() => handleWhatsAppClick("استشارة قانونية عامة")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 md:gap-3 bg-black text-white text-base md:text-lg lg:text-xl font-bold px-8 md:px-10 py-4 md:py-5 rounded-lg hover:bg-black/90 transition-all hover:scale-105 shadow-xl mx-4"
          >
            <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
            تواصل عبر واتساب
          </button>
        </div>
      </section>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default Services;