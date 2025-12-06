import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, Instagram, Linkedin, CheckCircle2 } from 'lucide-react';

interface ContactPageProps {
  onBack: () => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'مشاوره رایگان',
    description: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Dynamic SEO title
  useEffect(() => {
    document.title = 'تماس با ما و مشاوره تخصصی - Flew AI';
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct mailto link
    const subject = `درخواست جدید از سایت Flew AI: ${formData.type}`;
    const body = `نام: ${formData.name}\nتلفن: ${formData.phone}\nنوع درخواست: ${formData.type}\n\nتوضیحات:\n${formData.description}`;
    
    const mailtoLink = `mailto:info@flew.ir?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success state
    setIsSubmitted(true);
    
    // Reset form after a delay
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        type: 'مشاوره رایگان',
        description: ''
      });
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-6">
            شروع همکاری با <span className="text-red-500">Flew AI</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            برای مشاوره رایگان، سفارش پروژه یا دریافت دموی سازمانی فرم زیر را پر کنید.
            تیم ما در کمتر از ۲ ساعت کاری با شما تماس می‌گیرد.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-gray-800 rounded-3xl p-6 md:p-8 border border-gray-700 shadow-2xl order-2 lg:order-1">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 animate-scale-in">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">درخواست شما ثبت شد!</h3>
                <p className="text-gray-300">نرم‌افزار ایمیل شما باز شد. لطفا ایمیل را ارسال کنید تا همکاران ما بررسی کنند.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-red-500 hover:text-white font-bold transition-colors"
                >
                  ارسال درخواست جدید
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 text-sm font-bold mb-2">نام و نام خانوادگی</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900 border border-gray-600 rounded-xl px-4 py-3.5 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors" 
                      placeholder="مثال: علی محمدی" 
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-bold mb-2">شماره موبایل</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900 border border-gray-600 rounded-xl px-4 py-3.5 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors text-right placeholder-gray-500" 
                      dir="ltr" 
                      placeholder="0912..." 
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-bold mb-2">نوع درخواست</label>
                  <select 
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full bg-gray-900 border border-gray-600 rounded-xl px-4 py-3.5 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors"
                  >
                    <option>مشاوره رایگان</option>
                    <option>سفارش ربات اینستاگرام</option>
                    <option>دستیار ترید و کریپتو</option>
                    <option>اتوماسیون سازمانی</option>
                    <option>همکاری تجاری / استخدام</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-bold mb-2">توضیحات پروژه</label>
                  <textarea 
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={5} 
                    className="w-full bg-gray-900 border border-gray-600 rounded-xl px-4 py-3.5 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors" 
                    placeholder="توضیح مختصری درباره نیاز کسب‌وکار خود بنویسید..."
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-600/30 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3">
                  <Send className="w-5 h-5" />
                  ارسال درخواست
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="bg-gray-800 rounded-3xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6 border-r-4 border-red-500 pr-4">اطلاعات تماس مستقیم</h3>
              <ul className="space-y-6">
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-red-500 shrink-0 border border-gray-700">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">تلفن مشاوره</div>
                    <a href="tel:09123772681" className="text-xl font-bold text-white hover:text-red-400 transition-colors" dir="ltr">0912 377 2681</a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-blue-500 shrink-0 border border-gray-700">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">ایمیل پشتیبانی</div>
                    <a href="mailto:support@flew.ir" className="text-lg font-bold text-white hover:text-blue-400 transition-colors">support@flew.ir</a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-green-500 shrink-0 border border-gray-700">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">دفتر مرکزی</div>
                    <div className="text-base font-bold text-white leading-relaxed">تهران، بلوار کشاورز، روبروی دانشگاه تهران، پلاک ۱۷</div>
                  </div>
                </li>
              </ul>

              <div className="mt-8 pt-8 border-t border-gray-700 flex gap-4 justify-center">
                 <a href="#" className="p-3 bg-gray-900 rounded-xl text-gray-400 hover:text-white hover:bg-red-600 transition-all border border-gray-700"><Instagram className="w-5 h-5" /></a>
                 <a href="#" className="p-3 bg-gray-900 rounded-xl text-gray-400 hover:text-white hover:bg-blue-600 transition-all border border-gray-700"><Linkedin className="w-5 h-5" /></a>
                 <a href="#" className="p-3 bg-gray-900 rounded-xl text-gray-400 hover:text-white hover:bg-blue-400 transition-all border border-gray-700"><Send className="w-5 h-5" /></a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-800 rounded-3xl overflow-hidden h-64 border border-gray-700 relative group cursor-pointer shadow-lg">
               <img 
                 src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
                 alt="Map" 
                 className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white text-gray-900 px-5 py-2.5 rounded-full font-bold shadow-xl flex items-center gap-2 group-hover:scale-105 transition-transform">
                    <MapPin className="w-4 h-4 text-red-600" />
                    مسیریابی در گوگل مپ
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;