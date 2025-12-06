import React from 'react';
import { SERVICES } from '../constants';
import { ArrowLeft } from 'lucide-react';

interface ServicesProps {
  onServiceClick: (id: number) => void;
}

const Services: React.FC<ServicesProps> = ({ onServiceClick }) => {
  return (
    <section id="services" className="py-24 bg-gray-900 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            خدمات <span className="text-red-500">پیشرو</span> Flew AI
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            ما تکنولوژی هوش مصنوعی را به ابزار خلق ثروت تبدیل می‌کنیم. 
            از تحلیل بازارهای مالی تا اتوماسیون کامل فرآیندهای سازمانی.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              onClick={() => onServiceClick(service.id)}
              className={`group relative rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 cursor-pointer flex flex-col h-full
                ${service.isHighlight 
                  ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-red-500 shadow-2xl shadow-red-500/20' 
                  : 'bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-red-500/50'
                }`}
            >
              {service.isHighlight && (
                <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-bl-xl z-10 shadow-lg tracking-wide">
                  پیشنهاد ویژه
                </div>
              )}
              
              {/* Animated background for highlighted items */}
              {service.isHighlight && (
                 <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none rounded-3xl"></div>
              )}

              <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 ${service.isHighlight ? 'bg-red-500/20' : 'bg-red-500/10'}`}></div>
              
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors border group-hover:border-red-500/30 shrink-0
                ${service.isHighlight 
                  ? 'bg-red-500/20 border-red-500/30' 
                  : 'bg-gray-900 border-gray-700 group-hover:bg-red-500/20'
                }`}>
                <service.icon className={`w-7 h-7 ${service.isHighlight ? 'text-red-500 drop-shadow-lg' : 'text-red-500 group-hover:text-red-400'}`} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 leading-tight">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed line-clamp-3 flex-grow">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-700/50 w-full">
                <span className={`text-[10px] md:text-xs font-bold px-2 py-1 rounded border ${service.isHighlight ? 'text-white bg-red-500/20 border-red-500/30' : 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'}`}>
                  {service.benefit}
                </span>
                <div className="flex items-center gap-1 text-xs text-gray-500 group-hover:text-white transition-colors font-bold group/btn">
                  مشاهده جزئیات
                  <ArrowLeft className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;