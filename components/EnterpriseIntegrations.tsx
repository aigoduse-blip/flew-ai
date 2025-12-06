
import React from 'react';
import { ENTERPRISE_INTEGRATIONS } from '../constants';

interface EnterpriseIntegrationsProps {
  onViewAllClick?: () => void;
}

const EnterpriseIntegrations: React.FC<EnterpriseIntegrationsProps> = ({ onViewAllClick }) => {
  return (
    <section id="integrations" className="py-24 bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-500 font-bold tracking-wider text-sm uppercase">مقیاس‌پذیری بی‌پایان</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-2 mb-6">
            ادغام‌های <span className="text-blue-500">سازمانی</span> و ERP
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            هوش مصنوعی ما به طور مستقیم با بزرگترین نرم‌افزارهای سازمانی دنیا صحبت می‌کند.
            بدون نیاز به تغییر زیرساخت، فرآیندها را اتوماتیک کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {ENTERPRISE_INTEGRATIONS.map((item) => (
            <div 
              key={item.id}
              className="bg-gray-800 border border-gray-700 hover:border-blue-500/50 p-6 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/10 group hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gray-900 border border-gray-700 group-hover:border-blue-500/30 transition-colors ${item.color}`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold text-gray-500 bg-gray-900 px-2 py-1 rounded">
                    اتصال API
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {item.name}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <p className="text-gray-500 text-sm mb-4">به دنبال اتصال به نرم‌افزار خاصی هستید؟</p>
            <button 
              onClick={onViewAllClick}
              className="text-white border border-gray-600 hover:border-white px-6 py-2 rounded-full transition-colors text-sm font-bold"
            >
                مشاهده لیست کامل ۵۰۰+ ادغام
            </button>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseIntegrations;
