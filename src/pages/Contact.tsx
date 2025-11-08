import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Twitter,
  Linkedin,
  Instagram,
  MessageCircle,
  Send,
} from "lucide-react";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    details: "",
    agreedToPrivacy: false,
  });

  const services = [
    "القانون التجاري والشركات",
    "قضايا الميراث والوصايا",
    "العقود والاتفاقيات القانونية",
    "التقاضي والمرافعات",
    "الاستشارات القانونية",
    "التحكيم والوساطة",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      toast.error("يرجى إدخال الاسم الكامل");
      return;
    }

    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      toast.error("يرجى إدخال بريد إلكتروني صحيح");
      return;
    }

    if (
      !formData.phone.trim() ||
      !/^(\+?966|0)?5[0-9]{8}$/.test(formData.phone.replace(/\s/g, ""))
    ) {
      toast.error("يرجى إدخال رقم جوال سعودي صحيح");
      return;
    }

    if (!formData.service) {
      toast.error("يرجى اختيار نوع الخدمة المطلوبة");
      return;
    }

    if (!formData.details.trim() || formData.details.length > 500) {
      toast.error("يرجى إدخال تفاصيل الاستفسار (حتى 500 حرف)");
      return;
    }

    if (!formData.agreedToPrivacy) {
      toast.error("يرجى الموافقة على سياسة الخصوصية");
      return;
    }

    setIsSubmitting(true);

    // Format WhatsApp message
    const message = `السلام عليكم،

*طلب استشارة قانونية جديد*

📋 *البيانات الشخصية:*
- الاسم: ${formData.name}
- البريد الإلكتروني: ${formData.email}
- رقم الجوال: ${formData.phone}

⚖️ *نوع الخدمة المطلوبة:*
${formData.service}

📝 *تفاصيل الاستفسار:*
${formData.details}

---
تم الإرسال من موقع المحامي عبدالرحيم الشهراني`;

    // URL encode the message
    const encodedMessage = encodeURIComponent(message);

    // WhatsApp business number
    const whatsappNumber = "966535500011";

    // Open WhatsApp in new tab
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank"
    );

    // Show success message
    toast.success("تم إرسال طلبك بنجاح! سيتم تحويلك إلى واتساب...");

    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        details: "",
        agreedToPrivacy: false,
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "العنوان",
      content: [
        "طريق الملك عبدالعزيز، العرين",
        "أبها ، المملكة العربية السعودية",
      ],
    },
    {
      icon: Phone,
      title: "تواصل معنا",
      content: [" 0011 550 53 966+", "للتواصل عبر الهاتف أو واتساب"],
    },
    {
      icon: Clock,
      title: "ساعات العمل",
      content: ["السبت - الخميس", "9:00 صباحاً - 10:00 مساءً", "الجمعة: مغلق"],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-36 bg-[url('/work/contact-us-hero.png')] bg-cover ">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]">
            اتصل بنا
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed px-4 [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]">
            نحن هنا لمساعدتك - تواصل معنا للحصول على استشارة قانونية مجانية
          </p>
        </div>
      </section>

      {/* Contact Form - Centered */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 lg:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center">
                نموذج التواصل
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <Label
                    htmlFor="name"
                    className="text-white font-medium text-right block mb-2 text-sm md:text-base"
                  >
                    الاسم الكامل *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="أدخل اسمك الكامل"
                    className="h-12 md:h-14 bg-black border-white/20 focus:border-gold text-white text-right text-sm md:text-base"
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="email"
                    className="text-white font-medium text-right block mb-2 text-sm md:text-base"
                  >
                    البريد الإلكتروني *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="example@email.com"
                    className="h-12 md:h-14 bg-black border-white/20 focus:border-gold text-white text-sm md:text-base"
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="phone"
                    className="text-white font-medium text-right block mb-2 text-sm md:text-base"
                  >
                    رقم الجوال *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="050 123 4567"
                    className="h-12 md:h-14 bg-black border-white/20 focus:border-gold text-white text-sm md:text-base"
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="service"
                    className="text-white font-medium text-right block mb-2 text-sm md:text-base"
                  >
                    نوع الخدمة المطلوبة *
                  </Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) =>
                      setFormData({ ...formData, service: value })
                    }
                    required
                  >
                    <SelectTrigger className="h-12 md:h-14 bg-black border-white/20 focus:border-gold text-white text-sm md:text-base">
                      <SelectValue placeholder="اختر نوع الخدمة" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-white/20">
                      {services.map((service) => (
                        <SelectItem
                          key={service}
                          value={service}
                          className="text-white text-sm md:text-base"
                        >
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label
                    htmlFor="details"
                    className="text-white font-medium text-right block mb-2 text-sm md:text-base"
                  >
                    تفاصيل استفسارك * (حتى 500 حرف)
                  </Label>
                  <Textarea
                    id="details"
                    value={formData.details}
                    onChange={(e) =>
                      setFormData({ ...formData, details: e.target.value })
                    }
                    placeholder="اكتب تفاصيل استفسارك القانوني هنا..."
                    className="min-h-28 md:min-h-32 bg-black border-white/20 focus:border-gold text-white text-right text-sm md:text-base"
                    maxLength={500}
                    required
                  />
                  <div className="text-xs text-white/50 mt-2 text-left">
                    {formData.details.length} / 500
                  </div>
                </div>

                <div className="flex items-start gap-2 md:gap-3">
                  <Checkbox
                    id="privacy"
                    checked={formData.agreedToPrivacy}
                    onCheckedChange={(checked) =>
                      setFormData({
                        ...formData,
                        agreedToPrivacy: checked as boolean,
                      })
                    }
                    className="mt-0.5 md:mt-1 border-white/20"
                    required
                  />
                  <Label
                    htmlFor="privacy"
                    className="text-xs md:text-sm text-white/70 cursor-pointer text-right"
                  >
                    أوافق على سياسة الخصوصية وأسمح للمكتب بالتواصل معي
                  </Label>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold hover:bg-gold/90 text-black font-bold text-base md:text-lg h-12 md:h-14"
                >
                  {isSubmitting ? (
                    "جاري الإرسال..."
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4 md:w-5 md:h-5" />
                      إرسال الطلب
                    </span>
                  )}
                </Button>
              </form>
            </div>

            {/* Contact Info Cards */}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-12">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 text-center"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-gold/10 rounded-lg flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <info.icon className="w-5 h-5 md:w-6 md:h-6 text-gold" />
                  </div>
                  <h3 className="font-bold mb-2 md:mb-3 text-sm md:text-base">
                    {info.title}
                  </h3>
                  {info.content.map((line, i) => (
                    <p
                      key={i}
                      className="text-xs md:text-sm text-white/60 leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
