
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Filter, Globe, Database, ShoppingCart, MessageSquare, CreditCard, LayoutGrid, CheckCircle2 } from 'lucide-react';

interface IntegrationsPageProps {
  onBack: () => void;
  onContact: () => void;
}

interface AppItem {
  name: string;
  category: string;
  icon: string; // URL or local path placeholder
  description: string;
  isIranian?: boolean;
}

const CATEGORIES = [
  { id: 'all', label: 'همه', icon: LayoutGrid },
  { id: 'crm', label: 'مدیریت مشتری (CRM)', icon: Database },
  { id: 'store', label: 'فروشگاه ساز', icon: ShoppingCart },
  { id: 'marketing', label: 'مارکتینگ', icon: Globe },
  { id: 'finance', label: 'مالی و حسابداری', icon: CreditCard },
  { id: 'communication', label: 'ارتباطات', icon: MessageSquare },
];

const APPS_DATA: AppItem[] = [
  // CRM
  { name: 'Salesforce', category: 'crm', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-salesforce-282298.png', description: 'اتصال لیدها و مدیریت پایپ‌لاین فروش.' },
  { name: 'HubSpot', category: 'crm', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-hubspot-282273.png', description: 'مارکتینگ اتومیشن و مدیریت مشتریان.' },
  { name: 'Microsoft Dynamics 365', category: 'crm', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Microsoft_Dynamics_365_icon.svg/1200px-Microsoft_Dynamics_365_icon.svg.png', description: 'یکپارچه‌سازی کامل ERP و CRM.' },
  { name: 'Didar CRM', category: 'crm', icon: 'https://didar.me/assets/img/logo.svg', description: 'اتصال کامل به دیدار (CRM ایرانی).', isIranian: true },
  { name: 'Zoho CRM', category: 'crm', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-zoho-282436.png', description: 'مدیریت کسب‌وکارهای کوچک و متوسط.' },
  
  // Store
  { name: 'WooCommerce', category: 'store', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-woocommerce-3521634-2945078.png', description: 'اتوماسیون سفارشات وردپرس.' },
  { name: 'Shopify', category: 'store', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-shopify-226579.png', description: 'مدیریت فروشگاه‌های بین‌المللی.' },
  { name: 'Digikala Seller', category: 'store', icon: 'https://yt3.googleusercontent.com/ytc/AIdro_n2d2Wd6oWzQz2q_hW2_hW2_hW2_hW2_hW2_hW2=s900-c-k-c0x00ffffff-no-rj', description: 'مدیریت پنل فروشندگان دیجی‌کالا.', isIranian: true },
  { name: 'Magento', category: 'store', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-magento-282448.png', description: 'فروشگاه‌های سازمانی ادوبی.' },

  // Marketing
  { name: 'Google Analytics 4', category: 'marketing', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-google-analytics-2038788-1721678.png', description: 'تحلیل ترافیک و رفتار کاربران.' },
  { name: 'Mailchimp', category: 'marketing', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-mailchimp-282450.png', description: 'ارسال کمپین‌های ایمیلی هوشمند.' },
  { name: 'Google Ads', category: 'marketing', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-google-ads-2981836-2476488.png', description: 'بهینه‌سازی بودجه تبلیغات (ROAS).' },
  
  // Finance
  { name: 'ZarrinPal', category: 'finance', icon: 'https://cdn.zarinpal.com/logos/logo-eng-white.svg', description: 'درگاه پرداخت و تایید تراکنش.', isIranian: true },
  { name: 'Hesabfa', category: 'finance', icon: 'https://hesabfa.com/assets/images/logo.svg', description: 'حسابداری ابری آنلاین.', isIranian: true },
  { name: 'SAP ERP', category: 'finance', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-sap-282442.png', description: 'مدیریت منابع سازمانی.' },
  
  // Communication
  { name: 'Telegram', category: 'communication', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-telegram-2752057-2284874.png', description: 'ربات‌های چت و مدیریت کانال.' },
  { name: 'WhatsApp', category: 'communication', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-whatsapp-282126.png', description: 'چت‌بات بیزنس API.' },
  { name: 'Slack', category: 'communication', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-slack-282432.png', description: 'نوتیفیکیشن‌های تیمی.' },
  { name: 'Bale', category: 'communication', icon: 'https://bale.ai/img/bale-logo.png', description: 'پیام‌رسان بله (بانکی).', isIranian: true },
];

const IntegrationsPage: React.FC<IntegrationsPageProps> = ({ onBack, onContact }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredApps = APPS_DATA.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          app.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || app.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-20">
      <div className="container mx-auto px-4">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 ml-2" />
          بازگشت به خانه
        </button>

        <div className="text-center mb-12">
          <span className="text-blue-500 font-bold tracking-wider text-sm uppercase mb-4 block">اکوسیستم Flew AI</span>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-6">
            اتصال به بیش از <span className="text-red-500">۵۰۰+</span> ابزار جهانی
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            پلتفرم ما با تمام ابزارهایی که روزانه استفاده می‌کنید هماهنگ است. 
            اگر ابزار شما در لیست نیست، ما آن را در کمتر از ۴۸ ساعت برای شما متصل می‌کنیم.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative mb-8">
            <input 
              type="text" 
              placeholder="جستجوی نام نرم‌افزار (مثلاً: Salesforce, Telegram, دیدار)..." 
              className="w-full bg-gray-800 border border-gray-700 rounded-2xl py-4 px-12 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all shadow-xl"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all border ${
                  activeCategory === cat.id 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/30' 
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          {filteredApps.map((app, idx) => (
            <div key={idx} className="bg-gray-800/50 border border-gray-700 hover:border-blue-500 rounded-xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 group flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-4 shadow-lg p-2 relative">
                {app.isIranian && (
                   <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10">ایرانی</span>
                )}
                {/* Fallback for broken images would be handled here in a real app */}
                <img src={app.icon} alt={app.name} className="w-full h-full object-contain" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{app.name}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4 min-h-[40px]">
                {app.description}
              </p>
              <button onClick={onContact} className="text-blue-400 text-sm font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                درخواست اتصال <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          
          {/* Custom Integration Card */}
          <div className="bg-gray-800/50 border border-dashed border-gray-600 hover:border-red-500 rounded-xl p-6 transition-all duration-300 group flex flex-col items-center justify-center text-center cursor-pointer" onClick={onContact}>
              <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center mb-4 border border-gray-700">
                <Database className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-gray-300 font-bold text-lg mb-2">نرم‌افزار شما نیست؟</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                ما می‌توانیم API اختصاصی شما را در ۴۸ ساعت متصل کنیم.
              </p>
              <span className="text-red-500 text-sm font-bold">سفارش اتصال اختصاصی &rarr;</span>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-blue-900/50 to-gray-800 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto border border-blue-500/30">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            قدرت اتوماسیون بدون مرز
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            فرقی نمی‌کند از نرم‌افزارهای ایرانی مثل <span className="text-white font-bold">دیدار و حسابفا</span> استفاده می‌کنید یا غول‌های جهانی مثل <span className="text-white font-bold">Salesforce</span>. ما همه را به هم وصل می‌کنیم.
          </p>
          <button 
            onClick={onContact}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-600/30 transition-all transform hover:scale-105"
          >
            مشاوره رایگان یکپارچه‌سازی
          </button>
        </div>
      </div>
    </div>
  );
};

export default IntegrationsPage;
