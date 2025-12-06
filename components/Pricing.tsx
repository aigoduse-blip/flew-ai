import React from 'react';
import { PLANS } from '../constants';
import { Check } from 'lucide-react';

interface PricingProps {
  onPlanClick: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onPlanClick }) => {
  return (
    <section id="pricing" className="py-24 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            تعرفه‌های <span className="text-red-500">اقتصادی</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            ۸۵٪ ارزان‌تر از راهکارهای خارجی. سرمایه‌گذاری کنید و با AI پول دربیارید.
          </p>
        </div>

        {/* Savings Calculator Visual */}
        <div className="max-w-3xl mx-auto mb-16 bg-gray-800/50 rounded-2xl p-6 md:p-8 border border-gray-700 backdrop-blur-sm">
           <h3 className="text-center text-xl font-bold text-white mb-6">مقایسه هزینه سالانه</h3>
           <div className="space-y-6">
              <div>
                 <div className="flex justify-between text-sm mb-2 text-gray-400">
                    <span>نرم‌افزارهای خارجی (Salesforce + HubSpot)</span>
                    <span>$12,000 / سال</span>
                 </div>
                 <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-500 w-full"></div>
                 </div>
              </div>
              <div>
                 <div className="flex justify-between text-sm mb-2 font-bold text-white">
                    <span className="flex items-center gap-2">Flew AI <span className="text-green-400 text-xs bg-green-500/20 px-2 py-0.5 rounded">۸۵٪ صرفه‌جویی</span></span>
                    <span>معادل $1,800 / سال</span>
                 </div>
                 <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-red-600 to-yellow-500 w-[15%]"></div>
                 </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative bg-gray-800 rounded-3xl p-8 border transition-transform duration-300 flex flex-col h-full ${plan.isPopular ? 'border-yellow-500 shadow-2xl shadow-yellow-500/10 md:scale-105 z-10' : 'border-gray-700 hover:border-gray-600'}`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold px-6 py-1.5 rounded-full text-sm shadow-lg whitespace-nowrap">
                  پیشنهاد ویژه
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="text-3xl font-black text-red-500 mb-6">{plan.price} <span className="text-sm text-gray-500 font-normal">/ ماهانه</span></div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-gray-300 text-sm leading-6">
                    <div className="bg-gray-700 p-0.5 rounded-full mt-0.5 shrink-0">
                      <Check className="w-3 h-3 text-green-400" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={onPlanClick}
                className={`block text-center w-full py-4 rounded-xl font-bold transition-all cursor-pointer shadow-lg active:scale-95 ${plan.isPopular ? 'bg-yellow-500 hover:bg-yellow-400 text-black shadow-yellow-500/20' : 'bg-gray-700 hover:bg-gray-600 text-white shadow-black/20'}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center bg-gray-800/30 p-6 rounded-2xl border border-gray-700/50 max-w-2xl mx-auto backdrop-blur-sm">
           <p className="text-gray-300 text-sm md:text-base">
             نیاز به پلن سازمانی دارید؟ برای پروژه‌های بزرگ و دسترسی API نامحدود با ما تماس بگیرید.
           </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;