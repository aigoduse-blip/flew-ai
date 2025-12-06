
import React from 'react';
import { Play, Rocket, MessageCircle, Zap, Server, Share2, Bot, Database, GitBranch, CheckSquare, Code2, Globe } from 'lucide-react';
import { TECH_STACK } from '../constants';

interface HeroProps {
  onDemoClick: () => void;
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onDemoClick, onContactClick }) => {
  return (
    <section id="home" className="relative pt-12 md:pt-20 pb-0 overflow-hidden bg-gray-900">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
         <div className="absolute -top-[20%] -right-[10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-red-600/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse"></div>
         <div className="absolute top-[40%] -left-[10%] w-[200px] md:w-[500px] h-[200px] md:h-[500px] bg-blue-500/10 rounded-full blur-[80px] md:blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 backdrop-blur border border-gray-700 text-yellow-400 mb-8 animate-fade-in-up">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-500"></span>
          </span>
          <span className="text-xs md:text-sm font-bold tracking-wide">نسل جدید اتوماسیون هوشمند ۲۰۲۵</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 max-w-5xl mx-auto">
          پیشرو در خدمات اتوماسیون
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500 block md:inline mt-2 md:mt-0">
             با هوش مصنوعی
          </span>
        </h1>

        <p className="text-base md:text-xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed px-4">
          <strong className="text-white">وقت خود را با کارهای تکراری هدر ندهید!</strong> Flew AI با ساخت <span className="text-yellow-400">ایجنت‌های سازمانی</span>، فرآیندهای اداری را اتوماتیک می‌کند و مشتریان را به صورت خودکار جذب می‌نماید.
          <br/>
          <span className="text-red-400 font-bold block mt-4 text-lg md:text-2xl">کاهش ۵۰٪ هزینه‌ها + افزایش ۳۰۰٪ فروش</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 px-4 w-full max-w-lg mx-auto sm:max-w-none">
          <button 
            onClick={onContactClick}
            className="w-full sm:w-auto group relative bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-8 rounded-xl shadow-xl shadow-red-600/30 transition-all hover:scale-105 flex items-center justify-center gap-3"
          >
            <Rocket className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            شروع اتوماسیون
            <div className="absolute inset-0 rounded-xl bg-white/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
          
          <button 
            onClick={onDemoClick}
            className="w-full sm:w-auto bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-3"
          >
            <Play className="w-5 h-5 text-yellow-400" />
            مشاهده دمو زنده
          </button>
        </div>

        {/* Tech Stack Marquee */}
        <div className="mb-16 w-full max-w-6xl mx-auto px-4">
           <p className="text-gray-500 text-xs md:text-sm mb-6 font-bold tracking-widest uppercase opacity-80">قدرت گرفته از اکوسیستم تکنولوژی مدرن</p>
           <div className="overflow-hidden relative mask-linear py-4 bg-gray-800/30 rounded-2xl border border-gray-700/50 backdrop-blur-sm">
              <div className="flex gap-8 md:gap-12 animate-marquee whitespace-nowrap items-center">
                  {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
                    <div key={idx} className={`font-bold text-sm md:text-base flex items-center gap-2 md:gap-3 ${tech.color} px-4 py-2 rounded-xl bg-gray-900/50 border border-gray-700/50 transition-all cursor-default`}>
                        <tech.icon className="w-4 h-4 md:w-5 md:h-5" />
                        {tech.name}
                    </div>
                  ))}
              </div>
           </div>
        </div>

        {/* Visual: Complex Automation Workflow Node Editor */}
        <div className="relative mx-auto max-w-7xl px-2 md:px-0 mb-[-80px] md:mb-[-150px] z-20">
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent z-30 h-full w-full pointer-events-none"></div>
            
            <div className="bg-gray-800 border border-gray-700 rounded-3xl p-1 shadow-2xl overflow-hidden transform rotate-x-6 perspective-1000 origin-bottom">
                <div className="bg-[#0B0F17] rounded-2xl overflow-hidden h-[350px] md:h-[600px] relative font-sans select-none">
                    
                    {/* Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>

                    {/* SVG Connections Layer - Responsive Scale */}
                    <div className="absolute inset-0 w-full h-full flex items-center justify-center transform scale-[0.4] sm:scale-[0.6] md:scale-100 origin-top md:origin-center mt-8 md:mt-0">
                        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" style={{ minWidth: '1000px', minHeight: '600px' }}>
                            <defs>
                                <linearGradient id="connGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#4B5563" />
                                    <stop offset="100%" stopColor="#9CA3AF" />
                                </linearGradient>
                                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                                    <feGaussianBlur stdDeviation="3" result="blur" />
                                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                </filter>
                            </defs>
                            
                            {/* Path 1: Start -> Router */}
                            <path d="M 150 300 C 250 300, 250 300, 350 300" stroke="#4B5563" strokeWidth="3" fill="none" />
                            
                            {/* Path 2: Router -> Top Branch (AI) */}
                            <path d="M 450 300 C 500 300, 500 150, 600 150" stroke="#4B5563" strokeWidth="3" fill="none" />
                            
                            {/* Path 3: Router -> Bottom Branch (Finance) */}
                            <path d="M 450 300 C 500 300, 500 450, 600 450" stroke="#4B5563" strokeWidth="3" fill="none" />
                            
                            {/* Path 4: AI -> Integration */}
                            <path d="M 800 150 C 850 150, 850 150, 900 150" stroke="#4B5563" strokeWidth="3" fill="none" />
                            
                            {/* Animated Packets */}
                            <circle r="6" fill="#EAB308" filter="url(#glow)">
                                <animateMotion dur="3s" repeatCount="indefinite" path="M 150 300 C 250 300, 250 300, 350 300" keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
                            </circle>
                            <circle r="6" fill="#3B82F6" filter="url(#glow)">
                                <animateMotion dur="3s" begin="1s" repeatCount="indefinite" path="M 450 300 C 500 300, 500 150, 600 150" keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
                            </circle>
                            <circle r="6" fill="#10B981" filter="url(#glow)">
                                <animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" path="M 450 300 C 500 300, 500 450, 600 450" keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
                            </circle>
                             <circle r="6" fill="#A855F7" filter="url(#glow)">
                                <animateMotion dur="3s" begin="2.5s" repeatCount="indefinite" path="M 800 150 C 850 150, 850 150, 900 150" keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
                            </circle>
                        </svg>

                        {/* Node 1: Webhook Trigger */}
                        <div className="absolute top-[260px] left-[0px] w-48 bg-gray-800 border border-yellow-500/50 rounded-2xl p-4 shadow-[0_0_30px_rgba(234,179,8,0.15)] flex items-center gap-4 z-10 animate-pulse">
                            <div className="bg-yellow-500/20 p-3 rounded-xl"><Zap className="w-6 h-6 text-yellow-500" /></div>
                            <div>
                                <div className="text-xs text-gray-400 font-mono mb-1">Trigger</div>
                                <div className="text-base font-bold text-white">New Order</div>
                            </div>
                        </div>

                        {/* Node 2: Router */}
                        <div className="absolute top-[260px] left-[350px] w-32 bg-gray-800 border border-gray-600 rounded-2xl p-4 shadow-lg flex flex-col items-center justify-center z-10">
                            <div className="bg-gray-700 p-2 rounded-full mb-2"><GitBranch className="w-5 h-5 text-gray-300" /></div>
                            <div className="text-xs font-bold text-white">Condition</div>
                        </div>

                        {/* Node 3: AI Analysis (Top) */}
                        <div className="absolute top-[100px] left-[600px] w-64 bg-gray-800 border border-blue-500/50 rounded-2xl p-5 shadow-[0_0_30px_rgba(59,130,246,0.15)] z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-blue-500/20 p-2 rounded-xl"><Bot className="w-5 h-5 text-blue-500" /></div>
                                <div className="text-sm font-bold text-white">GPT-4 Analysis</div>
                            </div>
                            <div className="bg-black/40 rounded-lg p-3 text-[10px] font-mono text-blue-300 border border-blue-500/20 leading-relaxed">
                                "intent": "high_value_customer",<br/>
                                "sentiment": "positive"
                            </div>
                        </div>

                        {/* Node 4: Finance/Database (Bottom) */}
                        <div className="absolute top-[400px] left-[600px] w-60 bg-gray-800 border border-green-500/50 rounded-2xl p-5 shadow-[0_0_30px_rgba(16,185,129,0.15)] z-10">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="bg-green-500/20 p-2 rounded-xl"><Database className="w-5 h-5 text-green-500" /></div>
                                <div className="text-sm font-bold text-white">SAP / ERP</div>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-gray-400 bg-gray-900/50 p-2 rounded-lg">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
                                Updating Ledger...
                            </div>
                        </div>

                        {/* Node 5: Integration (End) */}
                         <div className="absolute top-[110px] left-[900px] w-48 bg-gray-800 border border-purple-500/50 rounded-2xl p-4 shadow-lg z-10">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="bg-purple-500/20 p-2 rounded-xl"><Globe className="w-5 h-5 text-purple-500" /></div>
                                <div className="text-sm font-bold text-white">Salesforce</div>
                            </div>
                            <div className="text-xs text-gray-400 flex items-center gap-1 mt-2">
                                <CheckSquare className="w-3 h-3 text-green-500" /> Record Created
                            </div>
                        </div>

                        {/* Floating Status Code Snippet */}
                        <div className="absolute top-10 right-10 bg-[#1e1e1e]/90 backdrop-blur border border-gray-700 rounded-xl p-4 shadow-2xl animate-float hidden md:block z-20">
                            <div className="flex gap-1.5 mb-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                            </div>
                            <pre className="text-[10px] font-mono text-gray-300">
                                <span className="text-purple-400">await</span> ai.generate({"{"}
                                <br/>  model: <span className="text-green-400">"gpt-4"</span>,
                                <br/>  prompt: <span className="text-green-400">"Analyze user..."</span>
                                <br/>{"}"});
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
      <style>{`
        .mask-linear {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
