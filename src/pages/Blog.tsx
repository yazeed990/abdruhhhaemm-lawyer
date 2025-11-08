import { BookOpen, Calendar, FileText, Newspaper, BarChart3, ArrowRight } from "lucide-react";

const Blog = () => {
  const featuredArticle = {
    title: "دليلك الشامل لقوانين الميراث في المملكة",
    excerpt: "يعتبر الميراث من أهم المواضيع القانونية التي تشغل بال الكثيرين. في هذا المقال الشامل، نستعرض جميع جوانب قوانين الميراث في المملكة وفقاً للشريعة الإسلامية، مع توضيح كيفية توزيع التركات والحالات الخاصة.",
    category: "نصائح قانونية",
    date: "منذ أسبوع",
  };

  const articles = [
    { title: "أهم التعديلات على نظام الشركات السعودي لعام 2025", excerpt: "تعرف على أبرز التعديلات الجديدة التي طرأت على نظام الشركات وتأثيرها على الأعمال", category: "أخبار", date: "منذ أسبوعين" },
    { title: "كيف تحمي حقوقك عند إبرام عقد عمل؟", excerpt: "نصائح قانونية مهمة يجب معرفتها قبل التوقيع على أي عقد عمل لحماية حقوقك", category: "نصائح قانونية", date: "منذ 3 أيام" },
    { title: "دراسة حالة: نزاع تجاري تم حله عبر التحكيم", excerpt: "كيف ساعدنا أحد عملائنا في حل نزاع تجاري معقد بطريقة سريعة وفعالة", category: "دراسات حالة", date: "منذ 5 أيام" },
    { title: "ما هي حقوق المستهلك في المملكة؟", excerpt: "دليل شامل عن حقوق المستهلك وكيفية الدفاع عنها في حالة انتهاكها", category: "نصائح قانونية", date: "منذ أسبوع" },
    { title: "التحول الرقمي وتأثيره على العقود الإلكترونية", excerpt: "كيف غيّر التحول الرقمي طريقة إبرام العقود وما هي المتطلبات القانونية", category: "القانون التجاري", date: "منذ أسبوعين" },
    { title: "خطوات تأسيس شركة ناشئة في المملكة", excerpt: "دليل عملي يشرح الإجراءات القانونية اللازمة لتأسيس شركة ناشئة", category: "القانون التجاري", date: "منذ 10 أيام" },
  ];

  const categories = [
    { name: "نصائح قانونية", count: 12, icon: BookOpen },
    { name: "أخبار القوانين", count: 8, icon: Newspaper },
    { name: "دراسات حالة", count: 15, icon: BarChart3 },
    { name: "القانون التجاري", count: 10, icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 text-center">
          <BookOpen className="w-20 h-20 text-gold mx-auto mb-8" />
          <h1 className="text-6xl font-bold mb-6">المدونة القانونية</h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            مقالات ونصائح قانونية قيمة لمساعدتك على فهم حقوقك وواجباتك
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="bg-gold/10 flex items-center justify-center p-12">
                <BookOpen className="w-32 h-32 text-gold" />
              </div>
              <div className="p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6 w-fit">
                  {featuredArticle.category}
                </div>
                <h2 className="text-4xl font-bold mb-6 text-right">{featuredArticle.title}</h2>
                <p className="text-white/70 leading-relaxed mb-8 text-right">{featuredArticle.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-white/50 mb-8 justify-end">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featuredArticle.date}
                  </span>
                </div>
                <button className="bg-gold hover:bg-gold/90 text-black font-bold px-8 py-4 rounded-lg transition-all w-fit mr-auto hover:scale-105 flex items-center gap-2">
                  اقرأ المزيد
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories & Articles */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sticky top-24">
                <h3 className="text-xl font-bold mb-6 text-right">التصنيفات</h3>
                <ul className="space-y-3">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gold/10 transition-colors text-right group">
                        <div className="flex items-center gap-3">
                          <category.icon className="w-5 h-5 text-gold" />
                          <span className="text-white/70 group-hover:text-gold">{category.name}</span>
                        </div>
                        <span className="text-xs bg-gold/20 text-gold px-2 py-1 rounded-full">
                          {category.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Articles Grid */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 gap-6">
                {articles.map((article, index) => (
                  <div
                    key={index}
                    className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-gold/40 transition-all group cursor-pointer"
                  >
                    <div className="bg-gold/5 h-48 flex items-center justify-center">
                      <FileText className="w-16 h-16 text-gold/50 group-hover:text-gold transition-colors" />
                    </div>
                    <div className="p-6">
                      <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-3 py-1 rounded-full text-xs font-medium mb-4">
                        {article.category}
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-right group-hover:text-gold transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-white/60 leading-relaxed mb-4 text-right">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-white/50">
                        <span className="text-gold group-hover:gap-2 flex items-center gap-1 transition-all">
                          اقرأ المزيد ←
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {article.date}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
