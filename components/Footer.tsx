
import React from 'react';
import { Phone, Mail, MapPin, Instagram, Send, Linkedin, MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  const handleLinkClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavClick(sectionId);
  };

  return (
    <footer id="contact" className="bg-black pt-20 pb-10 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-16">
          <div className="col-span-1">
            <h3 
              className="text-3xl font-black text-white mb-6 cursor-pointer hover:opacity-80 transition-opacity inline-block"
              onClick={(e) => handleLinkClick(e, 'home')}
            >
              Flew <span className="text-red-500">AI</span>
            </h3>
            <p className="text-gray-500 text-sm leading-7 mb-6 text-justify">
              Flew AI، پیشگام در ارائه راهکارهای هوش مصنوعی برای کسب‌وکارهای ایرانی. 
              ما با ترکیب دانش بازارهای مالی، صادرات و تکنولوژی روز، مسیر موفقیت تجاری شما را هموار می‌کنیم.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/989123772681" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-red-500 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-500 hover:text-white transition-all">
                <Send className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-700 hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">خدمات اصلی</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'solutions')} className="hover:text-red-400 transition-colors">هوش مصنوعی صادراتی</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'solutions')} className="hover:text-red-400 transition-colors">تحلیل بازار کریپتو</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'services')} className="hover:text-red-400 transition-colors">اتوماسیون بازاریابی</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'services')} className="hover:text-red-400 transition-colors">چت‌بات‌های فروش</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">دسترسی سریع</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-white transition-colors">درباره ما</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'pricing')} className="hover:text-white transition-colors">مشاوره سازمانی</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'blog')} className="hover:text-white transition-colors">وبلاگ تخصصی</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-white transition-colors">قوانین و مقررات</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">تماس با ما</h4>
            <ul className="space-y-5 text-sm text-gray-400">
              <li className="flex items-center gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-red-500 transition-colors">
                    <Phone className="w-5 h-5 text-white" />
                </div>
                <a href="tel:09123772681" className="font-bold text-lg text-white hover:text-red-400 transition-colors" dir="ltr">0912 377 2681</a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-red-500 transition-colors">
                    <Mail className="w-5 h-5 text-white" />
                </div>
                <span>support@flew.ir</span>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-red-500 transition-colors">
                    <MapPin className="w-5 h-5 text-white shrink-0" />
                </div>
                <span>تهران، بلوار کشاورز، روبروی دانشگاه تهران، پلاک ۱۷</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            © ۲۰۲۵ Flew AI. توسعه داده شده توسط علی اویسی و افشین احمدی. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
