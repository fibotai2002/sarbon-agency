import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, CheckCircle, BarChart, Users, Zap, TrendingUp, ShieldCheck, Phone, ArrowRight, Instagram, Send, Play } from 'lucide-react';
import { LeadFormData, Theme } from './types';

// --- Sub-components placed here for single-file structure requirement adherence ---

/* --- Icons & UI Elements --- */
const Logo = () => (
  <div className="flex items-center gap-3 font-heading font-bold text-2xl tracking-tighter select-none cursor-pointer group">
    <div className="flex items-end gap-[3px] h-8 pb-1">
      <div className="w-[8px] h-[60%] bg-sarbon-primary rounded-sm group-hover:h-[70%] transition-all duration-300"></div>
      <div className="w-[8px] h-[100%] bg-sarbon-primary rounded-sm group-hover:h-[90%] transition-all duration-300"></div>
      <div className="w-[8px] h-[60%] bg-sarbon-primary rounded-sm group-hover:h-[70%] transition-all duration-300"></div>
    </div>
    <span className="text-sarbon-dark dark:text-white tracking-widest text-xl">SARBON</span>
  </div>
);

// Scroll Animation Component
interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
}

const RevealOnScroll: React.FC<RevealOnScrollProps> = ({ children, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className} transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {children}
    </div>
  );
};

/* --- Sections --- */

const HeroSection = ({ onCtaClick }: { onCtaClick: () => void }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-transparent to-white/50 dark:to-transparent">
      {/* Background blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-sarbon-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 space-y-8 animate-fade-in-up text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sarbon-primary/10 text-sarbon-primary font-medium text-sm border border-sarbon-primary/20 backdrop-blur-sm">
              <Zap size={16} className="fill-current" />
              <span>Biznesingizni keyingi bosqichga olib chiqing</span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-tight tracking-tight">
              Nazariya emas, <br />
              <span className="text-gradient">amaliy yechimlar.</span>
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Biznesingiz ishlayaptimi yoki siz biznes ichida ishlayapsizmi?
              Biz sizga tizim yaratish, sotuvlarni oshirish va marketingni avtomatlashtirishda yordam beramiz.
            </p>

            <div className="space-y-3 mx-auto lg:mx-0 max-w-md">
              {[
                "Lid bor, lekin sotuv yo‘q",
                "Xodim bor, lekin tizim yo‘q",
                "Marketing bor, lekin natija o‘lchanmaydi"
              ].map((pain, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                  <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                  {pain}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center lg:justify-start">
              <button
                onClick={onCtaClick}
                className="px-8 py-4 bg-sarbon-primary text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg shadow-sarbon-primary/30 hover:shadow-sarbon-primary/50 hover:scale-105 active:scale-95 hover:brightness-110 flex items-center justify-center gap-2"
              >
                Bepul audit olish
                <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white dark:bg-sarbon-surface border border-slate-200 dark:border-slate-700 hover:border-sarbon-primary dark:hover:border-sarbon-primary text-slate-800 dark:text-white font-semibold rounded-2xl transition-all flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-sarbon-card active:scale-95">
                <Play size={18} />
                Konsultatsiyaga yozilish
              </button>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400 pt-4">
              <span className="flex items-center gap-1.5"><CheckCircle size={16} className="text-sarbon-primary" /> Tizim</span>
              <span className="flex items-center gap-1.5"><CheckCircle size={16} className="text-sarbon-primary" /> Sotuv</span>
              <span className="flex items-center gap-1.5"><CheckCircle size={16} className="text-sarbon-primary" /> Marketing</span>
            </div>
          </div>

          <div className="lg:w-1/2 relative animate-fade-in w-full max-w-lg lg:max-w-none mx-auto">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700/50 group">
              <div className="absolute inset-0 bg-sarbon-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                alt="Business Analytics Team"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sarbon-dark/90 via-sarbon-dark/20 to-transparent flex items-end p-8 z-20">
                <div className="glass-card p-4 rounded-xl border border-white/20 text-slate-800 dark:text-white w-full">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <TrendingUp className="text-green-500" size={20} />
                    </div>
                    <div>
                      <span className="font-bold block text-sm">O'sish ko'rsatkichlari</span>
                      <p className="text-xs opacity-80">Oxirgi chorak statistikasi</p>
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-green-500 h-full w-[85%] rounded-full"></div>
                  </div>
                  <div className="flex justify-between mt-2 text-xs font-semibold">
                    <span>Savdo hajmi</span>
                    <span className="text-green-500">+45%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-sarbon-primary/30 rounded-full blur-2xl animate-pulse-slow"></div>
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow delay-75"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemSolution = () => {
  return (
    <section className="py-24 bg-white dark:bg-sarbon-surface transition-colors relative">
      <div className="container mx-auto px-6">
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Muammo va Yechim</h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg">Biznesdagi tartibsizlikdan tizimli daromadga o'tish yo'li.</p>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              problem: "Mijozlar bazasi yo'q, hamma narsa daftarda yoki excelda.",
              solution: "CRM tizimi orqali barcha mijozlar bir joyda jamlanadi.",
              icon: <Users className="w-6 h-6 text-white" />,
              color: "from-blue-500 to-blue-600"
            },
            {
              problem: "Sotuvchilar rejasiz ishlaydi, KPI tizimi mavjud emas.",
              solution: "Aniq KPI va skriptlar orqali savdo natijalarini oshiramiz.",
              icon: <BarChart className="w-6 h-6 text-white" />,
              color: "from-purple-500 to-purple-600"
            },
            {
              problem: "Marketing byudjeti samarasiz sarflanmoqda.",
              solution: "Lidlar oqimini tahlil qilib, maqsadli auditoriyaga chiqamiz.",
              icon: <TrendingUp className="w-6 h-6 text-white" />,
              color: "from-emerald-500 to-emerald-600"
            }
          ].map((item, idx) => (
            <RevealOnScroll key={idx} className="h-full">
              <div className="bg-slate-50 dark:bg-sarbon-card p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:border-sarbon-primary/30 transition-all duration-300 group h-full flex flex-col relative overflow-hidden">
                {/* Hover gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/0 group-hover:from-sarbon-primary/5 group-hover:to-transparent transition-all duration-500"></div>

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 text-red-500 flex items-center justify-center">
                      <X size={20} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Muammo</span>
                  </div>

                  <h3 className="font-bold text-lg mb-2 text-slate-800 dark:text-white leading-tight">{item.problem}</h3>

                  <div className="my-6 border-t border-dashed border-slate-300 dark:border-slate-700 relative">
                    <div className="absolute left-1/2 -top-3 -translate-x-1/2 bg-slate-50 dark:bg-sarbon-card px-2 text-slate-400">
                      <ArrowRight size={20} className="rotate-90 md:rotate-0 md:transform md:-rotate-0" />
                    </div>
                  </div>

                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>

                  <h3 className="font-bold text-lg mb-2 text-sarbon-primary">Yechim:</h3>
                  <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{item.solution}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-[#0A1A1A]">
      <div className="container mx-auto px-6">
        <RevealOnScroll className="text-center mb-16">
          <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-sarbon-primary uppercase bg-sarbon-primary/10 rounded-full">
            Yo'nalishlar
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Xizmatlarimiz</h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg">Sizning biznesingiz uchun maxsus yondashuv.</p>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Avtomatlashtirish",
              desc: "CRM tizimlarini joriy qilish, hisobotlarni raqamlashtirish va biznes jarayonlarini optimallashtirish.",
              img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              icon: <Zap size={24} />
            },
            {
              title: "Savdo Bo'limi",
              desc: "Call-center tashkil qilish, sotuv skriptlarini yozish, xodimlarni o'qitish va KPI tizimini o'rnatish.",
              img: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              icon: <Phone size={24} />
            },
            {
              title: "Marketing",
              desc: "SMM strategiyasi, target reklama va doimiy lidlar oqimini yo'lga qo'yish.",
              img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              icon: <ShareIcon />
            }
          ].map((service, idx) => (
            <RevealOnScroll key={idx} className="h-full">
              <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-sarbon-surface border border-slate-200 dark:border-slate-800 transition-all hover:-translate-y-2 hover:shadow-2xl h-full flex flex-col">
                <div className="h-56 overflow-hidden relative">
                  <div className="absolute inset-0 bg-sarbon-primary/20 mix-blend-overlay z-10"></div>
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                  {/* Floating Icon */}
                  <div className="absolute -bottom-6 right-8 w-14 h-14 bg-sarbon-primary text-white rounded-2xl flex items-center justify-center shadow-lg shadow-sarbon-primary/40 transform group-hover:rotate-12 transition-all duration-300 z-20">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8 pt-10 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 font-heading">{service.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed mb-6 flex-grow">{service.desc}</p>
                  <button className="text-sarbon-primary font-bold flex items-center gap-2 text-sm hover:gap-3 transition-all group-hover:text-blue-400">
                    Batafsil ma'lumot <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

// Helper icon component
const ShareIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><polyline points="16 6 12 2 8 6" /><line x1="12" y1="2" x2="12" y2="15" /></svg>
)

const WhySarbon = () => {
  return (
    <section className="py-24 bg-sarbon-dark text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-sarbon-primary/10 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <RevealOnScroll>
            <div className="inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-white uppercase bg-white/10 rounded-full border border-white/20">
              Qadriyatlar
            </div>
            <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6 leading-tight">Nega aynan <br /><span className="text-sarbon-primary">Sarbon?</span></h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">Bizning asosiy qadriyatlarimiz — sizning biznesingiz muvaffaqiyati garovidir. Biz shunchaki xizmat ko'rsatmaymiz, biz hamkorlik qilamiz.</p>

            <div className="space-y-4">
              {[
                { title: "Halollik", desc: "Biz har bir kelishuvda ochiq va shaffofmiz. Yashirin to'lovlar yo'q." },
                { title: "Natija", desc: "Biz shunchaki maslahat bermaymiz, real natijaga ishlaymiz." },
                { title: "Tartib", desc: "Har bir jarayon soat kabi aniq ishlashi shart." }
              ].map((val, i) => (
                <div key={i} className="group flex gap-5 p-5 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 hover:border-white/20 hover:translate-x-2 duration-300 cursor-default">
                  <div className="w-12 h-12 rounded-xl bg-sarbon-primary/20 text-sarbon-primary flex items-center justify-center shrink-0 group-hover:bg-sarbon-primary group-hover:text-white transition-colors">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">{val.title}</h3>
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="relative lg:h-auto">
            <div className="aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden border border-white/10 relative z-10 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover" alt="Team meeting" />
              <div className="absolute inset-0 bg-sarbon-primary/20 mix-blend-overlay"></div>
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-medium italic">"Bizning maqsadimiz — O'zbekistondagi har bir biznesni tizimli qilish."</p>
              </div>
            </div>
            {/* Abstract shapes */}
            <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 border-2 border-sarbon-primary/30 rounded-3xl -z-0"></div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-sarbon-primary/20 rounded-full blur-3xl"></div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-24 bg-white dark:bg-sarbon-surface transition-colors">
      <div className="container mx-auto px-6">

        {/* Stats */}
        <RevealOnScroll>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 border-b border-slate-200 dark:border-slate-800 pb-16">
            {[
              { num: "50+", label: "Muvaffaqiyatli loyihalar" },
              { num: "3x", label: "O'rtacha savdo o'sishi" },
              { num: "100%", label: "Mijozlar mamnuniyati" },
              { num: "24/7", label: "Qo'llab-quvvatlash" }
            ].map((stat, i) => (
              <div key={i} className="text-center group hover:-translate-y-1 transition-transform">
                <div className="text-3xl lg:text-5xl font-bold text-sarbon-primary mb-3 font-heading group-hover:scale-110 transition-transform duration-300 inline-block">{stat.num}</div>
                <div className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Logos */}
        <div className="flex flex-wrap justify-center gap-8 lg:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          {/* Placeholders for partner logos - using clean typography for now */}
          {['Cambridge', 'Merit', 'Registon', 'Pdp', 'Najot Ta\'lim'].map((logo, i) => (
            <div key={i} className="text-xl md:text-2xl font-bold text-slate-400 hover:text-sarbon-primary cursor-default transition-colors">{logo}</div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadForm = () => {
  const [formData, setFormData] = useState<LeadFormData>({ name: '', phone: '', businessType: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Telegram Bot Configuration
    // Telegram Bot Configuration
    const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const ADMIN_IDS = import.meta.env.VITE_TELEGRAM_ADMIN_IDS?.split(',') || [];

    const message = `
<b>🔔 Yangi Buyurtma! (Saytdan)</b>

👤 <b>Ism:</b> ${formData.name}
📞 <b>Telefon:</b> ${formData.phone}
🏢 <b>Biznes turi:</b> ${formData.businessType}
    `;

    try {
      // Send to all admins in parallel
      await Promise.all(ADMIN_IDS.map(chatId =>
        fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'HTML'
          })
        })
      ));

      setStatus('success');
      setFormData({ name: '', phone: '', businessType: '' });

      // Auto-reset status after 5s
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      console.error("Telegram send error", err);
    }
  };

  return (
    <section id="contact" className="py-24 bg-sarbon-dark relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-sarbon-primary/5 skew-x-12 transform origin-top-right"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-blue-600/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-white dark:bg-sarbon-surface rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/10">
          <div className="md:w-5/12 p-10 lg:p-12 bg-sarbon-primary text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 opacity-50"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-heading font-bold mb-6">Strategik Auditga Yoziling</h3>
              <p className="text-blue-50 mb-8 leading-relaxed opacity-90">Mutaxassislarimiz biznesingizni tahlil qilib, o'sish nuqtalarini ko'rsatib berishadi. Bu mutlaqo bepul.</p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-white text-sarbon-primary flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs opacity-70">Biz bilan bog'laning</p>
                    <p className="font-semibold">+998 91 286 66 99</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-white text-sarbon-primary flex items-center justify-center shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="text-xs opacity-70">Xavfsizlik</p>
                    <p className="font-semibold">Ma'lumotlaringiz himoyalangan</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-8 border-t border-white/20">
              <div className="flex gap-4">
                <Instagram className="cursor-pointer hover:text-white/80 transition-colors" />
                <Send className="cursor-pointer hover:text-white/80 transition-colors" />
              </div>
            </div>
          </div>

          <div className="md:w-7/12 p-10 lg:p-12 bg-white dark:bg-[#0d2424]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 ml-1">Ismingiz</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-sarbon-dark/50 focus:ring-2 focus:ring-sarbon-primary focus:border-transparent transition-all outline-none text-slate-800 dark:text-white placeholder-slate-400"
                  placeholder="Ali Valiyev"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 ml-1">Telefon raqam</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-sarbon-dark/50 focus:ring-2 focus:ring-sarbon-primary focus:border-transparent transition-all outline-none text-slate-800 dark:text-white placeholder-slate-400"
                  placeholder="+998 91 286 66 99"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 ml-1">Biznes turi</label>
                <div className="relative">
                  <select
                    value={formData.businessType}
                    onChange={e => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-sarbon-dark/50 focus:ring-2 focus:ring-sarbon-primary focus:border-transparent transition-all outline-none text-slate-800 dark:text-white appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Tanlang</option>
                    <option value="O'quv markazi">O'quv markazi / Maktab</option>
                    <option value="Savdo">Savdo (Do'kon/Retail)</option>
                    <option value="Xizmat ko'rsatish">Xizmat ko'rsatish</option>
                    <option value="Ishlab chiqarish">Ishlab chiqarish</option>
                    <option value="Boshqa">Boshqa</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ArrowRight className="rotate-90" size={16} />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 mt-4 bg-sarbon-dark text-white font-bold rounded-xl hover:bg-slate-800 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100 shadow-xl"
              >
                {status === 'submitting' ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Yuborilmoqda...
                  </span>
                ) : status === 'success' ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle size={20} />
                    Muvaffaqiyatli yuborildi
                  </span>
                ) : (
                  <>
                    Auditga yozilish <ArrowRight size={20} />
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 rounded-xl text-center text-sm font-medium animate-fade-in flex items-center justify-center gap-2">
                  <CheckCircle size={16} /> Arizangiz qabul qilindi! Tez orada aloqaga chiqamiz.
                </div>
              )}
              {status === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-center text-sm font-medium animate-fade-in">
                  Xatolik yuz berdi. Iltimos qayta urinib ko'ring yoki telefon orqali bog'laning.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
        <Logo />
        <div className="flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-sarbon-primary transition-colors">Bosh sahifa</a>
          <a href="#services" className="hover:text-sarbon-primary transition-colors">Xizmatlar</a>
          <a href="#contact" className="hover:text-sarbon-primary transition-colors">Bog'lanish</a>
        </div>
        <div className="flex gap-4">
          <a href="https://t.me/sarbon_agency" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sarbon-primary hover:text-white transition-all transform hover:-translate-y-1">
            <Send size={20} />
          </a>
          <a href="https://www.instagram.com/sarbonagency" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all transform hover:-translate-y-1">
            <Instagram size={20} />
          </a>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-60">
        <p>© Sarbon Agency 2024. Barcha huquqlar himoyalangan.</p>
        <p>Created by Abdulvosit Zokirjonov</p>
      </div>
    </div>
  </footer>
);

// --- Main App Component ---

const App = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved as Theme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-sarbon-primary/30 selection:text-sarbon-primary">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 dark:bg-sarbon-dark/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Logo />

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-sarbon-primary transition-colors">Bosh sahifa</a>
            <a href="#services" className="text-sm font-medium hover:text-sarbon-primary transition-colors">Xizmatlar</a>
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={scrollToContact}
              className="px-6 py-2.5 bg-sarbon-primary text-white rounded-full font-medium hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
            >
              Bog'lanish
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleTheme} className="p-2 text-slate-600 dark:text-slate-300">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-slate-600 dark:text-slate-300">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-sarbon-dark border-b border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4 shadow-xl animate-fade-in z-50">
            <a href="#" onClick={() => setMenuOpen(false)} className="py-3 text-lg font-medium border-b border-slate-100 dark:border-slate-800">Bosh sahifa</a>
            <a href="#services" onClick={() => setMenuOpen(false)} className="py-3 text-lg font-medium border-b border-slate-100 dark:border-slate-800">Xizmatlar</a>
            <button onClick={() => { scrollToContact(); setMenuOpen(false); }} className="w-full py-4 mt-2 bg-sarbon-primary text-white rounded-xl font-bold text-center shadow-lg">Bog'lanish</button>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        <HeroSection onCtaClick={scrollToContact} />
        <ProblemSolution />
        <Services />
        <WhySarbon />
        <SocialProof />
        <LeadForm />
      </main>

      <Footer />
    </div>
  );
};

export default App;