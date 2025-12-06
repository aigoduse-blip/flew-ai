
import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  TrendingUp, 
  Workflow, 
  Send, 
  MessageCircle, 
  CheckCircle2, 
  ArrowLeft, 
  Bot, 
  FileText,
  Play,
  Activity
} from 'lucide-react';

interface DemoPageProps {
  onBack: () => void;
  onOrder: () => void;
}

const DemoPage: React.FC<DemoPageProps> = ({ onBack, onOrder }) => {
  const [activeTab, setActiveTab] = useState<'instagram' | 'crypto' | 'automation'>('instagram');

  // Dynamic SEO title
  useEffect(() => {
    document.title = 'دموی زنده و شبیه‌ساز هوش مصنوعی - Flew AI';
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-20 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 ml-2" />
          بازگشت به خانه
        </button>

        <div className="text-center mb-12">
          <div className="inline-block bg-red-600/20 text-red-500 font-bold px-4 py-1.5 rounded-full text-xs md:text-sm mb-4 animate-pulse">
             محیط شبیه‌سازی شده
          </div>
          <h1 className="text-3xl md:text-6xl font-black text-white mb-4">
            تجربه <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">زنده</span> Flew AI
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            یکی از سناریوهای زیر را انتخاب کنید و ببینید Flew AI چگونه کسب‌وکار شما را متحول می‌کند.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          <button 
            onClick={() => setActiveTab('instagram')}
            className={`flex items-center gap-2 px-5 py-3 md:px-6 md:py-4 rounded-xl font-bold transition-all w-full md:w-auto justify-center text-sm md:text-base ${activeTab === 'instagram' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-pink-500/30 scale-105' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
          >
            <Instagram className="w-5 h-5" />
            ربات فروش اینستاگرام
          </button>
          <button 
            onClick={() => setActiveTab('crypto')}
            className={`flex items-center gap-2 px-5 py-3 md:px-6 md:py-4 rounded-xl font-bold transition-all w-full md:w-auto justify-center text-sm md:text-base ${activeTab === 'crypto' ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/30 scale-105' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
          >
            <TrendingUp className="w-5 h-5" />
            دستیار ترید و کریپتو
          </button>
          <button 
            onClick={() => setActiveTab('automation')}
            className={`flex items-center gap-2 px-5 py-3 md:px-6 md:py-4 rounded-xl font-bold transition-all w-full md:w-auto justify-center text-sm md:text-base ${activeTab === 'automation' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-105' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
          >
            <Workflow className="w-5 h-5" />
            اتوماسیون اداری
          </button>
        </div>

        {/* Demo Container */}
        <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-3xl p-4 md:p-8 shadow-2xl min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden">
           
           {activeTab === 'instagram' && <InstagramDemo onOrder={onOrder} />}
           {activeTab === 'crypto' && <CryptoDemo onOrder={onOrder} />}
           {activeTab === 'automation' && <AutomationDemo onOrder={onOrder} />}

        </div>

      </div>
    </div>
  );
};

// --- Sub-Components for Demos ---

const InstagramDemo: React.FC<{ onOrder: () => void }> = ({ onOrder }) => {
  const [messages, setMessages] = useState<{id: number, text: string, sender: 'user' | 'bot'}[]>([
    { id: 1, text: 'سلام، به فروشگاه ما خوش اومدید! 👋 من دستیار هوشمند هستم. چطور میتونم کمکتون کنم؟', sender: 'bot' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [context, setContext] = useState<'initial' | 'price' | 'size' | 'order'>('initial');

  const handleUserMessage = (text: string) => {
    setMessages(prev => [...prev, { id: Date.now(), text, sender: 'user' }]);
    setIsTyping(true);

    const randomDelay = Math.floor(Math.random() * 1000) + 1000; // 1-2s delay

    setTimeout(() => {
      let botReply = '';
      const lowerText = text.toLowerCase();

      if (lowerText.includes('قیمت')) {
        setContext('price');
        botReply = 'این مدل کتونی اورجینال هست و قیمتش ۳,۴۵۰,۰۰۰ تومان هست. 👟 رنگ‌بندی: مشکی، سفید، طوسی. کدوم رنگ رو میپسندید؟';
      } 
      else if (lowerText.includes('سایز') || lowerText.includes('اندازه')) {
        setContext('size');
        botReply = 'سایزهای موجود: ۴۰ تا ۴۵. قالب استاندارد هست. 📏 برای چه سایزی راهنمایی لازم دارید؟';
      }
      else if (lowerText.includes('خرید') || lowerText.includes('سفارش')) {
        setContext('order');
        botReply = 'عالی! برای ثبت سفارش روی لینک زیر کلیک کنید و پرداخت امن انجام بدید: 👇\n\n🔗 flew.ir/pay/123\n\nبعد از پرداخت، کد پیگیری براتون پیامک میشه.';
      }
      else if (context === 'price' && (text.includes('مشکی') || text.includes('سفید'))) {
         botReply = `رنگ ${text} موجود هست. چه سایزی نیاز دارید؟`;
      }
      else {
        botReply = 'میتونم در مورد قیمت، سایز یا نحوه سفارش راهنماییتون کنم. روی دکمه‌های پایین هم میتونید کلیک کنید.';
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: botReply, sender: 'bot' }]);
      setIsTyping(false);
    }, randomDelay);
  };

  return (
    <div className="w-full max-w-[320px] sm:max-w-sm md:max-w-md bg-white rounded-[2rem] md:rounded-[3rem] border-4 md:border-8 border-gray-900 overflow-hidden shadow-2xl relative h-[500px] md:h-[600px] flex flex-col mx-auto">
      {/* Phone Header */}
      <div className="bg-gray-100 px-4 md:px-6 py-4 border-b flex items-center gap-3">
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[2px] shrink-0">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
             <Bot className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
          </div>
        </div>
        <div>
           <div className="font-bold text-gray-800 text-sm">Flew Shop Bot</div>
           <div className="text-[10px] md:text-xs text-gray-500">پاسخگویی خودکار • آنلاین</div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-blue-500 text-white rounded-tr-none' : 'bg-gray-200 text-gray-800 rounded-tl-none'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start">
             <div className="bg-gray-200 p-3 rounded-2xl rounded-tl-none flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
             </div>
           </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="p-3 md:p-4 bg-white border-t">
        <div className="flex gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
           <button onClick={() => handleUserMessage('قیمت این مدل چنده؟')} className="whitespace-nowrap px-3 py-1.5 md:px-4 md:py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-[10px] md:text-xs font-bold text-gray-700 transition-colors border border-gray-300">💰 قیمت چنده؟</button>
           <button onClick={() => handleUserMessage('سایز ۴۲ دارید؟')} className="whitespace-nowrap px-3 py-1.5 md:px-4 md:py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-[10px] md:text-xs font-bold text-gray-700 transition-colors border border-gray-300">📏 سایز بندی</button>
           <button onClick={() => handleUserMessage('میخوام سفارش بدم')} className="whitespace-nowrap px-3 py-1.5 md:px-4 md:py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-[10px] md:text-xs font-bold text-gray-700 transition-colors border border-gray-300">🛒 خرید</button>
        </div>
        <div className="relative">
           <input type="text" placeholder="پیام..." disabled className="w-full bg-gray-100 rounded-full py-2.5 md:py-3 px-4 text-sm text-right focus:outline-none opacity-50 cursor-not-allowed" />
           <button className="absolute left-2 top-1/2 -translate-y-1/2 text-blue-500"><Send className="w-4 h-4 md:w-5 md:h-5" /></button>
        </div>
      </div>
      
      {/* Overlay CTA */}
      <div className="absolute top-1/2 right-[-140px] hidden lg:block w-64">
          <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-xl">
             <p className="text-gray-300 text-sm mb-3">
               دیدی چقدر سریع بود؟ مشتری شما منتظر نمیمونه. همین الان ربات رو فعال کن.
             </p>
             <button onClick={onOrder} className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 rounded-lg text-sm transition-colors">
               سفارش ربات اینستاگرام
             </button>
          </div>
          <svg className="absolute top-10 -left-8 text-gray-500 w-8 h-8 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
      </div>
    </div>
  );
};

const CryptoDemo: React.FC<{ onOrder: () => void }> = ({ onOrder }) => {
   const [price, setPrice] = useState(64230.50);
   const [chartPoints, setChartPoints] = useState<number[]>([50, 55, 53, 58, 62, 59, 65, 70, 68, 75]);
   const [signal, setSignal] = useState<'NEUTRAL' | 'BUY' | 'SELL'>('NEUTRAL');

   useEffect(() => {
     const interval = setInterval(() => {
        const change = (Math.random() - 0.4) * 100; // Slightly bullish
        setPrice(p => p + change);
        
        setChartPoints(prev => {
           const newPoint = prev[prev.length - 1] + (Math.random() - 0.4) * 10;
           const newArr = [...prev.slice(1), newPoint];
           
           // Simple logic for signal
           if (newPoint > 80 && signal !== 'SELL') setSignal('SELL');
           else if (newPoint < 40 && signal !== 'BUY') setSignal('BUY');
           else if (newPoint > 40 && newPoint < 80) setSignal('NEUTRAL');
           
           return newArr;
        });
     }, 1000);
     return () => clearInterval(interval);
   }, [signal]);

   const normalize = (val: number) => 100 - ((val - 30) / (100 - 30)) * 100;
   const pathD = `M ${chartPoints.map((p, i) => `${i * 10},${normalize(p)}`).join(' L ')}`;

   return (
      <div className="w-full max-w-3xl bg-[#0B1221] rounded-2xl border border-gray-700 p-4 md:p-6 shadow-2xl relative">
         <div className="flex flex-col md:flex-row justify-between items-center mb-6 md:mb-8 gap-4">
            <div className="flex items-center gap-4 w-full md:w-auto">
               <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-500 font-bold text-xl shrink-0">₿</div>
               <div>
                  <div className="text-gray-400 text-sm font-bold">Bitcoin / USDT</div>
                  <div className="text-3xl font-mono font-bold text-white transition-all duration-300">
                     ${price.toFixed(2)}
                  </div>
               </div>
            </div>
            <div className={`px-6 py-2 rounded-lg font-black text-xl animate-pulse w-full md:w-auto text-center transition-colors
               ${signal === 'BUY' ? 'bg-green-500 text-white' : 
                 signal === 'SELL' ? 'bg-red-500 text-white' : 'bg-gray-700 text-gray-400'}`}>
               {signal === 'BUY' ? 'خرید ⏫' : signal === 'SELL' ? 'فروش ⏬' : 'تحلیل...'}
            </div>
         </div>

         {/* Chart Area */}
         <div className="h-48 md:h-64 w-full bg-[#0f172a] rounded-lg relative overflow-hidden mb-6 border border-gray-800">
             {/* Grid Lines */}
             <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
                <div className="border-r border-b border-gray-800/50"></div>
                <div className="border-r border-b border-gray-800/50"></div>
                <div className="border-r border-b border-gray-800/50"></div>
                <div className="border-b border-gray-800/50"></div>
             </div>
             
             <svg className="absolute inset-0 w-full h-full" viewBox="0 0 90 100" preserveAspectRatio="none">
                <path d={pathD} fill="none" stroke={price > 64230 ? "#10b981" : "#ef4444"} strokeWidth="2" vectorEffect="non-scaling-stroke" className="transition-all duration-500 ease-linear" />
                <path d={`${pathD} L 90,100 L 0,100 Z`} fill={price > 64230 ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)"} stroke="none" className="transition-all duration-500 ease-linear" />
             </svg>
         </div>

         <div className="flex flex-col md:flex-row justify-between items-center bg-gray-800 p-4 rounded-xl gap-4">
             <div className="text-sm text-gray-400 text-center md:text-right">
                <Activity className="w-4 h-4 inline ml-2" />
                هوش مصنوعی در حال اسکن ۱۲ اندیکاتور...
             </div>
             <button onClick={onOrder} className="w-full md:w-auto bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2.5 px-6 rounded-lg transition-colors shadow-lg shadow-yellow-500/20">
                دسترسی به دستیار ترید
             </button>
         </div>
      </div>
   );
};

const AutomationDemo: React.FC<{ onOrder: () => void }> = ({ onOrder }) => {
   const [step, setStep] = useState(0); // 0: Idle, 1: Email, 2: AI, 3: Sheet, 4: Done

   const runScenario = () => {
      if (step > 0) return;
      setStep(1);
   };

   // State machine for animation to be safe on unmount
   useEffect(() => {
     let timer: ReturnType<typeof setTimeout>;
     if (step > 0 && step < 4) {
       timer = setTimeout(() => setStep(s => s + 1), 1500);
     } else if (step === 4) {
       timer = setTimeout(() => setStep(0), 4000);
     }
     return () => clearTimeout(timer);
   }, [step]);

   return (
      <div className="w-full max-w-4xl flex flex-col items-center">
         <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 mb-12 w-full justify-center relative py-4">
            {/* Connecting Line (Horizontal on Desktop, Vertical on Mobile) */}
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-1 bg-gray-700 -z-10 rounded-full">
               <div className={`h-full bg-blue-500 transition-all duration-[4500ms] ease-linear rounded-full ${step > 0 ? 'w-full' : 'w-0'}`}></div>
            </div>
            
            <div className="md:hidden absolute left-1/2 top-[10%] bottom-[10%] w-1 bg-gray-700 -z-10 rounded-full">
               <div className={`w-full bg-blue-500 transition-all duration-[4500ms] ease-linear rounded-full ${step > 0 ? 'h-full' : 'h-0'}`}></div>
            </div>

            {/* Nodes */}
            <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border-2 flex flex-col items-center justify-center bg-gray-800 transition-all duration-500 z-10 ${step >= 1 ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-110' : 'border-gray-600'}`}>
               <div className="bg-red-500/20 p-2 rounded-lg mb-2"><MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-red-400" /></div>
               <span className="text-[10px] md:text-xs font-bold text-gray-300">دریافت ایمیل</span>
               {step >= 1 && <CheckCircle2 className="w-4 h-4 text-green-500 absolute -top-2 -right-2 bg-gray-900 rounded-full" />}
            </div>

            <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border-2 flex flex-col items-center justify-center bg-gray-800 transition-all duration-500 z-10 ${step >= 2 ? 'border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.5)] scale-110' : 'border-gray-600'}`}>
               <div className="bg-purple-500/20 p-2 rounded-lg mb-2"><Bot className="w-5 h-5 md:w-6 md:h-6 text-purple-400" /></div>
               <span className="text-[10px] md:text-xs font-bold text-gray-300">تحلیل GPT-4</span>
               {step >= 2 && <CheckCircle2 className="w-4 h-4 text-green-500 absolute -top-2 -right-2 bg-gray-900 rounded-full" />}
            </div>

            <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border-2 flex flex-col items-center justify-center bg-gray-800 transition-all duration-500 z-10 ${step >= 3 ? 'border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)] scale-110' : 'border-gray-600'}`}>
               <div className="bg-green-500/20 p-2 rounded-lg mb-2"><FileText className="w-5 h-5 md:w-6 md:h-6 text-green-400" /></div>
               <span className="text-[10px] md:text-xs font-bold text-gray-300">ثبت در اکسل</span>
               {step >= 3 && <CheckCircle2 className="w-4 h-4 text-green-500 absolute -top-2 -right-2 bg-gray-900 rounded-full" />}
            </div>
         </div>

         {/* Log Console */}
         <div className="w-full max-w-2xl bg-black rounded-xl p-4 font-mono text-sm h-40 overflow-hidden border border-gray-800 shadow-inner mb-8">
            <div className="text-gray-500 border-b border-gray-800 pb-2 mb-2 flex justify-between">
                <span>System Logs</span>
                <span className="text-green-500 text-xs">● Running</span>
            </div>
            <div className="space-y-1">
               {step >= 1 && <div className="text-blue-400 animate-fade-in">> [10:00:01] New email received from customer.</div>}
               {step >= 2 && <div className="text-purple-400 animate-fade-in">> [10:00:02] AI extracted intent: "Purchase Inquiry".</div>}
               {step >= 3 && <div className="text-green-400 animate-fade-in">> [10:00:03] Data row added to Google Sheets (Row #452).</div>}
               {step >= 4 && <div className="text-yellow-400 animate-fade-in">> [10:00:04] Workflow completed successfully!</div>}
            </div>
         </div>

         <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button 
               onClick={runScenario}
               disabled={step > 0}
               className={`flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold transition-all w-full sm:w-auto ${step > 0 ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 hover:scale-105'}`}
            >
               <Play className="w-5 h-5" />
               {step > 0 ? 'در حال اجرا...' : 'اجرای سناریو'}
            </button>
            
            <button onClick={onOrder} className="px-8 py-3 rounded-xl font-bold border border-gray-600 hover:bg-white hover:text-black transition-all text-white w-full sm:w-auto">
               سفارش اتوماسیون
            </button>
         </div>
      </div>
   );
};

export default DemoPage;
