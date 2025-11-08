import { FaWhatsapp } from "react-icons/fa";


const WhatsAppButton = () => {
  const whatsappNumber = "966535500011";
  const message = "السلام عليكم، أرغب في الاستفسار عن الخدمات القانونية";

  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="hidden md:flex fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
      aria-label="تواصل عبر واتساب"
    >
      <FaWhatsapp className="w-6 h-6" />
      <span className="absolute left-full mr-3 bg-gray-900 text-white px-3 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        تواصل معنا
      </span>
    </button>
  );
};

export default WhatsAppButton;
