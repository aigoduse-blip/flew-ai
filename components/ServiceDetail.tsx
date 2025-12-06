import React, { useEffect } from 'react';
import { Service } from '../types';
import { ArrowLeft, CheckCircle2, MessageCircle, Phone, Lightbulb } from 'lucide-react';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
  onContact: () => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack, onContact }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [service]);

  // Dynamic SEO
  useEffect(() => {
    document.title = `${service.title} - Flew AI`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', service.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${service.title} - خدمات هوش مصنوعی Flew AI`);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', service.description);
  }, [service]);

  if (!service.details) return <div>اطلاعاتی یافت نشد.</div>;

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-20">
      {/* Hero Section of Service */}
      <div className="relative bg-gray-800 border-b border-gray-700 py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4 ml-2" />
            بازگشت به خانه
          </button>
          
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="bg-gray-700/50 p-6 rounded-3xl border border-gray-600 shadow-xl backdrop-blur-sm">
              <service.icon className="w-20 h-20 text-red-500" />
            </div>
            <div className="text-center md:text-right">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">{service.title}</h1>
              <p className="text-lg md:text-xl text-yellow-400 font-bold bg-yellow-500/10 inline-block px-4 py-1 rounded-full border border-yellow-500/20">{service.benefit}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-r-4 border-red-500 pr-4">توضیحات کامل</h2>
              <p className="text-gray-300 leading-8 text-lg text-justify whitespace-pre-line">
                {service.details.longDescription}
              </p>
            </section>

            {service.details.salesPsychology && (
              <section className="bg-gradient-to-r from-gray-800 to-gray-800/50 p-6 rounded-2xl border border-gray-700 border-l-4 border-l-yellow-500 relative overflow-hidden shadow-lg">
                <div className="absolute top-0 left-0 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl"></div>
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2 relative z-10">
                  <Lightbulb className="w-6 h-6 text-yellow-500" />
                  تحلیل روانشناسی فروش
                </h3>
                <p className="text-gray-300 leading-7 text-base italic relative z-10">
                  {service.details.salesPsychology}
                </p>
              </section>
            )}

            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-r-4 border-red-500 pr-4">ویژگی‌های کلیدی</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.details.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-gray-800 p-4 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-gray-300 leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-r-4 border-red-500 pr-4">فرآیند اجرا</h2>
              <div className="space-y-6">
                {service.details.process.map((step, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-red-600 group-hover:bg-red-500 transition-colors rounded-full flex items-center justify-center font-bold text-white shadow-lg shadow-red-600/30 shrink-0 z-10">
                        {idx + 1}
                      </div>
                      {idx !== service.details!.process.length - 1 && (
                        <div className="w-0.5 h-full bg-gray-700 my-2 group-hover:bg-gray-600 transition-colors"></div>
                      )}
                    </div>
                    <div className="pb-8 pt-1">
                      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-r-4 border-red-500 pr-4">سوالات متداول</h2>
              <div className="space-y-4">
                {service.details.faq.map((item, idx) => (
                  <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
                    <h4 className="font-bold text-white mb-3 text-lg flex items-start gap-2">
                        <span className="text-red-500 text-xl leading-none">؟</span> {item.q}
                    </h4>
                    <p className="text-gray-400 leading-relaxed pr-6">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-gray-800 rounded-2xl p-6 md:p-8 border border-gray-700 text-center shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-4">مشاوره رایگان</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  برای راه‌اندازی این سرویس در کسب‌وکارتان، همین حالا با کارشناسان ما صحبت کنید.
                </p>
                <div className="space-y-4">
                   <button onClick={onContact} className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-red-600/20 w-full animate-pulse cursor-pointer">
                      <Phone className="w-5 h-5" />
                      دریافت مشاوره تلفنی
                   </button>
                   <a 
                     href="https://wa.me/989123772681" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-6 rounded-xl transition-all w-full border border-green-500 shadow-lg shadow-green-600/20 cursor-pointer"
                   >
                      <MessageCircle className="w-5 h-5" />
                      چت در واتس‌اپ
                   </a>
                </div>
              </div>
              
              <div className="bg-yellow-500/10 rounded-2xl p-6 border border-yellow-500/30 backdrop-blur-sm">
                <h4 className="text-yellow-400 font-bold mb-2 flex items-center gap-2">
                   <CheckCircle2 className="w-5 h-5" />
                   گارانتی بازگشت وجه
                </h4>
                <p className="text-sm text-yellow-200/80 leading-relaxed">
                   در صورت عدم رضایت از عملکرد سیستم هوشمند در ماه اول، تمام وجه پرداختی عودت داده می‌شود.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;