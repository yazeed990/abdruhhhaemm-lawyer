import { Scale, Award, Users, Shield, Target, Heart, Lightbulb } from "lucide-react";

const About = () => {
  const timeline = [
    { year: "2011", title: "بداية المسيرة", description: "انطلاق قناة يوتيوب لنشر الوعي القانوني" },
    { year: "2015", title: "النمو والتطور", description: "توسع نطاق الخدمات القانونية وخدمات التوثيق" },
    { year: "2020", title: "التميز المهني", description: "تقديم آلاف الاستشارات القانونية الناجحة" },
    { year: "2025", title: "الريادة في عسير", description: "مكتب رائد في المحاماة والتوثيق في منطقة عسير" },
  ];

  const values = [
    { icon: Shield, title: "النزاهة", description: "نلتزم بأعلى معايير الشفافية والأمانة في جميع تعاملاتنا" },
    { icon: Award, title: "التميز", description: "نسعى دائماً لتقديم أفضل الخدمات القانونية بأعلى جودة" },
    { icon: Heart, title: "السرية", description: "نحافظ على خصوصية عملائنا وسرية معلوماتهم بشكل مطلق" },
    { icon: Target, title: "الالتزام", description: "نلتزم بتحقيق أهداف عملائنا والدفاع عن حقوقهم بكل قوة" },
  ];

  const team = [
    { name: "المحامي عبدالرحيم الشهراني", title: "محامي وموثق معتمد", experience: "خبرة واسعة", bio: "عضو الهيئة السعودية للمحامين - ترخيص وزارة العدل رقم 41413 - متخصص في الاستشارات القانونية والتوثيق - صاحب قناة يوتيوب بأكثر من 154 ألف مشاهدة" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 bg-[url('/work/services-hero.png')] bg-cover ">
        <div className="container mx-auto px-4 text-center">
          <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]">
            من نحن
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6 px-4 [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]">
            مكتب المحامي عبدالرحيم الشهراني
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed px-4 [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]">
            محامي وموثق معتمد • خبرة قانونية تثق بها
          </p>
        </div>
      </section>

      {/* Our Story - Split Layout */}
      <section className="py-12 md:py-20 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
              <div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 md:mb-8 text-right">قصتنا</h2>
                <p className="text-base md:text-lg text-white/80 leading-relaxed mb-4 md:mb-6 text-right">
                  مكتب المحامي والموثق عبدالرحيم الشهراني هو مكتب محاماة وتوثيق معتمد في أبها، يقدم خدمات قانونية متميزة للأفراد والشركات في المملكة العربية السعودية.
                </p>
                <p className="text-base md:text-lg text-white/80 leading-relaxed text-right">
                  نفخر بكوننا أعضاء معتمدين في الهيئة السعودية للمحامين، وحاصلين على ترخيص وزارة العدل رقم 41413، ونمتلك خبرة واسعة في مختلف المجالات القانونية والتوثيق.
                </p>
              </div>
              <div className="space-y-4 md:space-y-6">
                <div className="bg-gold/10 border border-gold/20 rounded-2xl p-6 md:p-8">
                  <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                    <Lightbulb className="w-6 h-6 md:w-8 md:h-8 text-gold flex-shrink-0" />
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-right">رؤيتنا</h3>
                  </div>
                  <p className="text-white/70 leading-relaxed text-right text-sm md:text-base">
                    أن نكون المكتب الرائد في تقديم الخدمات القانونية والتوثيق في منطقة عسير، ونساهم في نشر الوعي القانوني في المجتمع.
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
                  <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                    <Target className="w-6 h-6 md:w-8 md:h-8 text-gold flex-shrink-0" />
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-right">رسالتنا</h3>
                  </div>
                  <p className="text-white/70 leading-relaxed text-right text-sm md:text-base">
                    نلتزم بحماية حقوق عملائنا وتقديم استشارات قانونية دقيقة وموثوقة، مع الحفاظ على أعلى معايير السرية والاحترافية.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 lg:py-32 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block">المسيرة</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6">رحلة من الخبرة والنجاح</h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 px-4">أبرز المحطات في مسيرتنا المهنية</p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-4 md:gap-8">
              {timeline.map((item, index) => (
                <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-gold/40 transition-all">
                  <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gold/30 mb-3 md:mb-4">{item.year}</div>
                  <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3 text-right">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed text-right text-sm md:text-base">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values - Bento Grid */}
      <section className="py-16 md:py-24 lg:py-32 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block">قيمنا</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6">المبادئ التي نلتزم بها</h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 px-4">أسس العمل القانوني الناجح</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <div key={index} className="bg-black border border-white/10 rounded-2xl p-6 md:p-8 text-center hover:border-gold/40 transition-all group">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-6 h-6 md:w-8 md:h-8 text-gold" />
                </div>
                <h3 className="text-base md:text-lg lg:text-xl font-bold mb-2 md:mb-3">{value.title}</h3>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 md:py-24 lg:py-32 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-gold text-xs md:text-sm font-semibold tracking-wider uppercase mb-3 md:mb-4 block">من نكون</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6 px-4">المحامي عبدالرحيم الشهراني</h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 px-4">خبرة قانونية موثوقة • اعتماد رسمي</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-gold/40 transition-all text-center lg:col-span-3 max-w-2xl mx-auto">
                <div className="w-64 h-64  bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 bg-[url('/work/regular-person.png')] bg-contain">
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-2">{member.name}</h3>
                <div className="text-gold text-sm md:text-base mb-2">{member.title}</div>
                <div className="text-xs md:text-sm text-white/50 mb-3 md:mb-4">{member.experience}</div>
                <p className="text-xs md:text-sm text-white/60 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
