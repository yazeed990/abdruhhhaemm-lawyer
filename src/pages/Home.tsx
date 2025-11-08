import { Link } from "react-router-dom";
import { ArrowDown, Scale, Award, Users, Clock, CheckCircle, ArrowRight, Phone, MapPin, Lightbulb, FileSignature, Briefcase, FileText, Handshake, Gavel } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useState, useEffect } from "react";
import { useKeenSlider } from "keen-slider/react"


const Home = () => {
  const [counters, setCounters] = useState({ years: 0, cases: 0, success: 0 });

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const yearTarget = 14;
    const caseTarget = 154;
    const successTarget = 95;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setCounters({
        years: Math.floor(yearTarget * progress),
        cases: Math.floor(caseTarget * progress),
        success: Math.floor(successTarget * progress),
      });
      if (currentStep >= steps) clearInterval(interval);
    }, duration / steps);

    return () => clearInterval(interval);
  }, []);

  const [sliderRef] = useKeenSlider({
    slides: { perView: 1.2, spacing: 16 },
    breakpoints: {
      '(min-width: 640px)': { slides: { perView: 2.2, spacing: 24 }},
      '(min-width: 1024px)': { slides: { perView: 3.2, spacing: 32 }},
    },
    loop: true,
    rtl: true // Enable right-to-left for Arabic UI!
  })

  // Helper for initials avatars
  function getInitials(name) {
    return name.split(' ').map((n) => n[0]).join('').slice(0,2)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO - SPLIT SCREEN MODERN */}
      <section className="relative min-h-screen flex items-center overflow-hidden  ">
        <div className="container mx-auto px-4 py-20 md:py-32 ">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Right Side - Text Content */}
            <div className="text-right space-y-6 md:space-y-8 animate-fade-in">
              <div className="inline-block">
                <span className="text-gold text-xs md:text-sm font-bold tracking-wider border border-gold/30 px-3 md:px-4 py-1.5 md:py-2 rounded-full backdrop-blur-sm bg-gold/5">
                  المحامي عبدالرحيم الشهراني
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                نحمي حقوقك
                <br />
                <span className="text-gold">بخبرة وثقة</span>
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-white/80 max-w-xl mr-auto leading-relaxed">
                محامي وموثق معتمد في أبها • عضو الهيئة السعودية للمحامين • ترخيص وزارة العدل رقم 41413
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-end pt-4">
                <Link
                  to="/contact"
                  className="bg-gold text-black px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold hover:bg-gold/90 transition-all hover:scale-105 inline-flex items-center justify-center gap-2 text-sm md:text-base"
                >
                  احجز استشارة مجانية
                  <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
                </Link>
                <Link
                  to="/services"
                  className="border-2 border-white/20 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold hover:border-gold hover:text-gold transition-all text-sm md:text-base text-center"
                >
                  خدماتنا القانونية
                </Link>
              </div>
            </div>

            {/* Left Side - Visual Elements */}
            <div className="relative animate-fade-in mt-8 lg:mt-0" style={{ animationDelay: '0.2s' }}>
              <div className="relative bg-gold/5 border border-gold/20 rounded-2xl p-8 md:p-12 backdrop-blur">
                <img src="/logo.svg" className="w-24 h-24 md:w-32 md:h-32 text-gold mx-auto mb-6 md:mb-8" />
                <div className="text-center space-y-3 md:space-y-4">
                  <div className="text-4xl md:text-5xl font-bold text-gold">{counters.years}</div>
                  <div className="text-lg md:text-xl text-white/80">عام من الخبرة</div>
                  <div className="text-sm text-white/60 mt-2">منذ 2011</div>
                </div>
              </div>
              <div className="absolute -bottom-6 md:-bottom-8 -right-6 md:-right-8 bg-black border border-gold/20 rounded-2xl p-4 md:p-6 backdrop-blur">
                <div className="text-2xl md:text-3xl font-bold text-gold">{counters.success}%</div>
                <div className="text-xs md:text-sm text-white/60">نسبة النجاح</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden md:flex absolute bottom-12 left-1/2 transform -translate-x-1/2 flex-col items-center gap-2 animate-bounce">
          <span className="text-gold text-sm">مرر للأسفل</span>
          <ArrowDown className="w-6 h-6 text-gold" />
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 md:py-20 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="text-right space-y-4 md:space-y-6">
                <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase">من نحن</span>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">مكتب محاماة في أبها</h2>
                <p className="text-base md:text-lg text-white/80 leading-relaxed">
                  مكتب المحامي والموثق <span className="text-gold font-semibold text-lg md:text-2xl">عبدالرحيم الشهراني</span> هو مكتبكم القانوني المعتمد في منطقة عسير. نقدم خدمات قانونية وتوثيقية شاملة للأفراد والشركات منذ عام 2011.
                </p>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-start gap-3 justify-end">
                    <div className="text-right">
                      <h3 className="font-bold text-gold mb-1 text-sm md:text-base">عضوية معتمدة</h3>
                      <p className="text-white/70 text-xs md:text-sm">عضو الهيئة السعودية للمحامين</p>
                    </div>
                    <Award className="w-5 h-5 md:w-6 md:h-6 text-gold flex-shrink-0 mt-1" />
                  </div>
                  <div className="flex items-start gap-3 justify-end">
                    <div className="text-right">
                      <h3 className="font-bold text-gold mb-1 text-sm md:text-base">ترخيص رسمي</h3>
                      <p className="text-white/70 text-xs md:text-sm">ترخيص وزارة العدل رقم 41413</p>
                    </div>
                    <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-gold flex-shrink-0 mt-1" />
                  </div>
                  <div className="flex items-start gap-3 justify-end">
                    <div className="text-right">
                      <h3 className="font-bold text-gold mb-1 text-sm md:text-base">موقع متميز</h3>
                      <p className="text-white/70 text-xs md:text-sm">طريق الملك عبدالعزيز، أبها</p>
                    </div>
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-gold flex-shrink-0 mt-1" />
                  </div>
                </div>
              </div>
              <div className="">
                <img src="/work/formal-person.png" className="h-96 m-2 rounded-3xl" />
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="bg-gold/10 border border-gold/20 rounded-xl p-4 md:p-6 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gold mb-1 md:mb-2">14+</div>
                  <div className="text-xs md:text-sm text-white/70">سنة خبرة</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gold mb-1 md:mb-2">154K</div>
                  <div className="text-xs md:text-sm text-white/70">مشاهدة يوتيوب</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gold mb-1 md:mb-2">95%</div>
                  <div className="text-xs md:text-sm text-white/70">نسبة النجاح</div>
                </div>
                <div className="bg-gold/10 border border-gold/20 rounded-xl p-4 md:p-6 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gold mb-1 md:mb-2">6</div>
                  <div className="text-xs md:text-sm text-white/70">خدمات رئيسية</div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24 lg:py-32 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block">خدماتنا</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6">مجالات الخدمات القانونية</h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 max-w-2xl mx-auto px-4">
              نغطي كافة احتياجاتكم القانونية والتوثيقية بكفاءة عالية
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto mb-8 md:mb-12">
            {[
              { icon: Lightbulb, title: "الاستشارات القانونية", desc: "استشارات قانونية فورية ومتخصصة في جميع المجالات" },
              { icon: FileSignature, title: "خدمات التوثيق", desc: "توثيق العقود والوكالات والإفرغات العقارية" },
              { icon: Briefcase, title: "القانون التجاري", desc: "تأسيس الشركات والعقود التجارية" },
              { icon: FileText, title: "قضايا الميراث", desc: "حصر وتوزيع التركات وفق الشريعة" },
              { icon: Handshake, title: "العقود والاتفاقيات", desc: "صياغة ومراجعة العقود القانونية" },
              { icon: Gavel, title: "التقاضي والمرافعات", desc: "تمثيل قانوني أمام المحاكم" },
            ].map((service, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 hover:border-gold/40 transition-all text-right group">
                <service.icon className="text-3xl md:text-4xl mb-3 md:mb-4 text-" />
                <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 bg-gold text-black px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold hover:bg-gold/90 transition-all hover:scale-105 text-sm md:text-base"
            >
              عرض جميع الخدمات
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 lg:py-32 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block">لماذا نحن</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6">ما يميز مكتبنا القانوني</h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 max-w-2xl mx-auto px-4">
              نجمع بين الخبرة الطويلة والتقنيات الحديثة لخدمتكم
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto">
            {/* Large Card */}
            <div className="lg:col-span-2 bg-gold/10 border border-gold/20 rounded-2xl p-6 md:p-8 lg:p-12 hover:border-gold/40 transition-all group">
              <img src="/court-logo.svg" className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 text-gold mb-4 md:mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4 text-right">خبرة قانونية وتوثيقية متميزة</h3>
              <p className="text-white/70 text-sm md:text-base lg:text-lg text-right leading-relaxed">
                عضو معتمد في الهيئة السعودية للمحامين بترخيص وزارة العدل رقم 41413، نمتلك خبرة واسعة
                في مختلف المجالات القانونية وخدمات التوثيق، مع سجل حافل في تحقيق أفضل النتائج
              </p>
            </div>

            {/* Tall Card */}
            <div className="md:row-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-gold/40 transition-all group">
              <Users className="w-10 h-10 md:w-12 md:h-12 text-gold mb-4 md:mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-3 md:mb-4 text-right">خدمات متنوعة</h3>
              <p className="text-white/60 text-sm md:text-base text-right leading-relaxed mb-6 md:mb-8">
                متخصصون في كافة المجالات القانونية والتوثيق
              </p>
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center justify-end gap-2 md:gap-3">
                  <span className="text-white/80 text-sm md:text-base">استشارات قانونية</span>
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-gold" />
                </div>
                <div className="flex items-center justify-end gap-2 md:gap-3">
                  <span className="text-white/80 text-sm md:text-base">خدمات توثيق</span>
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-gold" />
                </div>
                <div className="flex items-center justify-end gap-2 md:gap-3">
                  <span className="text-white/80 text-sm md:text-base">تقاضي ومرافعات</span>
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-gold" />
                </div>
              </div>
            </div>

            {/* Medium Card */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-gold/40 transition-all group">
              <Clock className="w-10 h-10 md:w-12 md:h-12 text-gold mb-4 md:mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-3 md:mb-4 text-right">دعم متواصل</h3>
              <p className="text-white/60 text-sm md:text-base text-right leading-relaxed">
                نحن متاحون للرد على استفساراتكم ومتابعة قضاياكم على مدار الساعة
              </p>
            </div>

            {/* Stats Card */}
            <div className="bg-gold text-white rounded-2xl p-6 md:p-8 text-center">
              <img src="/youtube.png" className="w-16 h-16 mx-auto" />
              <div className="text-4xl md:text-5xl font-bold mb-2">{counters.cases}K</div>
              <div className="text-lg md:text-xl font-semibold">مشاهدة على يوتيوب</div>
              <p className="text-black/70 mt-3 md:mt-4 text-sm md:text-base">نشر الوعي القانوني</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - TIMELINE */}
      <section className="py-16 md:py-24 lg:py-32 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block">خطوات العمل</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6">طريقة عملنا معك</h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 px-4">نتبع منهجية واضحة لضمان حصولك على أفضل خدمة قانونية</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="space-y-8 md:space-y-12">
              {[
                { num: "١", title: "الاستشارة الأولية", desc: "نستمع لقضيتك ونفهم احتياجاتك القانونية بشكل دقيق" },
                { num: "٢", title: "التحليل القانوني", desc: "ندرس القضية بعمق ونحدد أفضل الاستراتيجيات القانونية" },
                { num: "٣", title: "وضع الخطة", desc: "نضع خطة عمل واضحة مع جدول زمني محدد" },
                { num: "٤", title: "التنفيذ والمتابعة", desc: "ننفذ الإجراءات القانونية ونتابع القضية بدقة واحترافية" },
              ].map((step, index) => (
                <div key={index} className="flex gap-4 md:gap-8 items-start group">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center text-2xl md:text-3xl font-bold text-gold group-hover:scale-110 transition-transform">
                      {step.num}
                    </div>
                  </div>
                  <div className="flex-1 pt-2 md:pt-4">
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3 text-right">{step.title}</h3>
                    <p className="text-white/60 text-sm md:text-base lg:text-lg text-right leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-24 lg:py-32 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block">شهادات العملاء</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6">ماذا يقول عملاؤنا</h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 px-4">تقييمات حقيقية من عملاء استفادوا من خدماتنا</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-7xl mx-auto">
            {[
  { "name": "Abdulilah Alenezi", "role": "مرشد محلي·224 مراجعة·1109 صور", "text": "شكرا ع تواصلكم وحرصكم المتواصل ، ان شاء الله موفقين دائما 🌷" },
  { "name": "A.q", "role": "مرشد محلي·37 مراجعة·7 صور", "text": "من لا يشكر الناس لا يشكر الله . شكرا شكرا شكرا . محامي متعاون ومريح التعامل معه و يجيب لك الايجابيه صدق بنفس الوقت صادق من البداية معاك من الناحيه الماليه اما بخصوص القضية نفسها تعود لنوعها . ومتمكن في مجالة . الله يوفقه ويبارك له بحلالة …المزيد" },
  { "name": "Nasser Nasser", "role": "مرشد محلي·3 مراجعات·18 صورة", "text": "حينما تحضر لشخص يسخره الله لك ويكون سبباً بعد الله في استعادة حقك بالنظام ، ويحضر إليك من يرغب بتوثيق حقه ليطمئن ، ويحضر إليك من شعر بخوفه من دعوى رُفعت ضده فيشعر بأنه مُطمئِناً حينما قام بتوكيلك، …المزيد" },
  { "name": "Khalid Al badawi", "role": "مراجعة واحدة·صورة واحدة", "text": "تعاملت مع المكتب في قضية تخصني و اخرى تخص شركتي لاول مره قبل عام. و كان اختيارهم عن طريق تزكية من احد اصدقائي لأني قد مررت قبل هذي المرة بعدة تجارب سيئة كان همها الربح المادي فقط. و بصراحة و بكل امتنان كنت موفقا جدا بفضل الله في اختياري حيث …المزيد" },
  { "name": "GD gd", "role": "مرشد محلي·167 مراجعة·21 صورة", "text": "اشكر المحامي عبدالرحيم الشهراني والمحامي وليد العمودي على استقبالهم و إنجازاتهم" },
  { "name": "ابوحسن", "role": "مرشد محلي·172 مراجعة·46 صورة", "text": "رجل ذوخلق ومحترم في مواعيده انصح به فيه مستشار مصري معه تعامله ممتاز ولديه سعة صدر" },
  { "name": "عمر القحطاني", "role": "16 مراجعة·صورة واحدة", "text": "صراحه يعتبر من افضل المكاتب في ابها محامي متخصص في الشؤون الجزائية والتجارية : عنده مستشار موهوووووب يتمتع بخبرة واسعة في كثير من القضايا صاحب شخصية قويه جدا" },
  { "name": "Mohmad al zahir", "role": "3 مراجعات", "text": "اشهد لله اني تعاملت مع مكتب المحامي / عبدالرحيم الشهراني وتحديدا مع المستشار /عمر العجمي وان خالي كان في قضيه قويه جداً وصعبه وكان خروجه منها صعب وكان المستشار عمرو يتعامل معنا كان القضيه له شخصياً ويطمننا بنجاحها رغم الإجراءات صعبه وضده …المزيد" },
  { "name": "nadia “‫بريق الماس‬‎”‬‏", "role": "مرشد محلي·16 مراجعة·73 صورة", "text": "ذهبت للمحامي عبدالرحيم للاستشاري وبدون مجامله كفى ووفى واعطاني حلول لموضوعي وانار بصيرتي الله يوفقه ويسعده شكرا لك استاذ عبدالرحيم ولشخصك الكريم الراقي" },
  { "name": "Riyad Alqahtani", "role": "4 مراجعات", "text": "كل الشكر والتقدير للمحامي عبدالرحيم الشهراني على هذا الجهد اللي سووه في قضيتي اللي اتعبتني ٦سنين واشكر المستشار عمر العجمي فنان لابعد درجه واسلوب محترم وحرفيه مهنيه عاليه جدااا وبعد الله ثم هو ما انحلت قضيتي" }
].map((testimonial, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-gold/40 transition-all">
                <div className="flex gap-1 mb-3 md:mb-4 justify-end">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-gold text-lg md:text-xl">★</span>
                  ))}
                </div>
                <p className="text-white/80 text-right mb-4 md:mb-6 leading-relaxed text-sm md:text-base">"{testimonial.text}"</p>
                <div className="text-right">
                  <div className="font-bold text-gold text-sm md:text-base">{testimonial.name}</div>
                  <div className="text-white/60 text-xs md:text-sm">{testimonial.role}</div>
                </div>
              </div>
              
            ))}
          </div>
          <div
            className="text-center mt-16"
            
          >
            {/* <p className="text-foreground/60 text-lg mb-4">
              تقييم 5/5 نجوم على <FcGoogle className="w-6 h-6" />
              من 35+ مراجعة
            </p> */}
            <a
              href="https://www.google.com/maps/place/%D9%85%D9%83%D8%AA%D8%A8+%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%85%D9%8A+%D9%88%D8%A7%D9%84%D9%85%D9%88%D8%AB%D9%82+%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%8A%D9%85+%D8%A7%D9%84%D8%B4%D9%87%D8%B1%D8%A7%D9%86%D9%8A%E2%80%AD/@18.2285822,42.5263686,15.25z/data=!4m8!3m7!1s0x15e354b8fe3c75c3:0x16ab86ebba00a978!8m2!3d18.2274571!4d42.5190263!9m1!1b1!16s%2Fg%2F11f1nnc5h3?hl=ar-NL&entry=ttu&g_ep=EgoyMDI1MTEwNC4xIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#eee] font-bold text-lg hover:text-gold/80 transition-colors duration-300 group"
            >
              <span>اطلع على جميع التقييمات</span>
              <FcGoogle className="w-5 h-5 fill-gold text-gold group-hover:rotate-12 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </section>

      

      {/* CTA SECTION */}
      <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-gold via-gold/95 to-gold/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white/95 mb-4 md:mb-6 px-4">
              استشارتك القانونية تبدأ من هنا
            </h2>
            <p className="text-base md:text-lg lg:text-2xl text-white/80 mb-8 md:mb-10 max-w-2xl mx-auto px-4">
              تواصل معنا الآن واحصل على استشارة قانونية مجانية
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center px-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 md:gap-3 bg-black text-white text-base md:text-lg lg:text-xl font-bold px-8 md:px-10 py-4 md:py-5 rounded-lg hover:bg-black/90 transition-all hover:scale-105 shadow-xl"
              >
                تواصل معنا الآن
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </Link>
              <a
                href="tel:+966535500011"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 md:gap-3 bg-white/10 backdrop-blur-sm text-white text-base md:text-lg lg:text-xl font-bold px-8 md:px-10 py-4 md:py-5 rounded-lg border-2 border-black/20 hover:bg-white/20 transition-all"
                dir="ltr"
              >
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-black" />
                +966 53 550 0011
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
     
    </div>
  );
};

const ArrowLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

export default Home;
