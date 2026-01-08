import React, { useState, useEffect } from 'react';
import { MapPin, Globe, Moon, Sun, Utensils, Wine, PlusCircle, MinusCircle, Star, ChevronDown, Phone, Instagram, Facebook, Calendar, Clock, Users, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AzureHero = () => {
  const [activeCategory, setActiveCategory] = useState('lounge');
  const [expandedItem, setExpandedItem] = useState(null);
  const [lang, setLang] = useState('en');
  const [currentImage, setCurrentImage] = useState(""); 
  const [scrolled, setScrolled] = useState(false);
  
  // --- BOOKING STATE ---
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStatus, setBookingStatus] = useState('idle'); // idle, loading, success
  const [guests, setGuests] = useState(2);

  // Handle Scroll for Navbar Styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax Mouse State
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX - innerWidth / 2) / 100; 
    const y = (e.clientY - innerHeight / 2) / 100;
    setMousePosition({ x, y });
  };

  // CATEGORY DEFAULTS
  const categories = [
    { id: 'breakfast', icon: <Sun size={20} />, defaultImg: "https://images.unsplash.com/photo-1662038271111-5b1c0b4157e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YnJlYWtmYXN0JTIwdGFibGV8ZW58MHx8MHx8fDA%3D" },
    { id: 'lunch', icon: <Utensils size={20} />, defaultImg: "https://images.unsplash.com/photo-1662982692115-743f9e716b98?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTAzfHxkaW5pbmd8ZW58MHx8MHx8fDA%3D" },
    { id: 'lounge', icon: <Moon size={20} />, defaultImg: "https://instagram.fadj1-1.fna.fbcdn.net/v/t51.75761-15/513808524_18115647556487092_8429175769933326630_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=MzY2MjMyMDgyMzYwODc0NjkyNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNDd4MTY3OS5zZHIuQzMifQ%3D%3D&_nc_ohc=PbovKndqU3gQ7kNvwEr-8z5&_nc_oc=AdnY7VFqOOy0PrgsuBQl_vr4FsoPEnw7SkPKDV0YD3x8Ggs7JvDV3uQTib_2LVp0S2U&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fadj1-1.fna&_nc_gid=MmhV-rsWf30vy9Vz5AAeLw&oh=00_Afq9uA9cU4T3QnS7UgY03pdatcaCf70oigH1VMdlZr1RDg&oe=69653048" },
  ];

  useEffect(() => {
    const cat = categories.find(c => c.id === activeCategory);
    setCurrentImage(cat.defaultImg);
  }, [activeCategory]);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingStatus('loading');
    // Simulate API call
    setTimeout(() => {
        setBookingStatus('success');
    }, 2000);
  };

  const t = {
    en: {
      location: "Sweifih, Amman",
      book: "Book Table",
      menu: "Menu",
      hero_sub: "AMMAN",
      tagline: "The Art of Sky Dining",
      desc: "Experience Amman's skyline with unmatched elegance.",
      scroll: "Scroll to Explore",
      cats: { breakfast: "Morning", lunch: "Dining", lounge: "Lounge" },
      pairingText: "Chef recommends pairing with:",
      footer: {
        powered: "Powered by",
        agency: "Mawqeijo",
        rights: "© 2025 Azure Amman. All rights reserved."
      },
      form: {
        title: "Reserve Your Table",
        name: "Full Name",
        phone: "Phone Number",
        date: "Date",
        time: "Time",
        guests: "Guests",
        btn: "Confirm Request",
        success: "Reservation Received",
        successSub: "We will contact you shortly to confirm."
      },
      items: {
        breakfast: [
          { name: "Halloumi Manakish", pair: "Turkish Coffee", price: "3.50", img: "https://bistrobadia.de/wp-content/uploads/2022/07/manakish-halloumi-tomate-1.jpg" },
          { name: "Maqdoos Fatteh", pair: "Fresh Orange Juice", price: "4.25", img: "https://tiffinandteaofficial.com/wp-content/uploads/2024/07/281122_71-2.jpg" },
          { name: "Turkish Coffee", pair: "Date Cake", price: "3.00", img: "https://images.unsplash.com/photo-1661685249316-a06e692e1cb2?w=500&auto=format&fit=crop" }
        ],
        lunch: [
          { name: "Ribeye Steak", pair: "Cabernet Sauvignon", price: "28.00", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&auto=format&fit=crop" },
          { name: "Azure Burger", pair: "Smoked Mojito", price: "14.00", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop" },
          { name: "Chicken Alfredo", pair: "White Wine", price: "12.00", img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&auto=format&fit=crop" }
        ],
        lounge: [
          { name: "Signature Shisha", pair: "Moroccan Tea", price: "12.00", img: "https://images.unsplash.com/photo-1662805522314-d316b95046b1?w=500&auto=format&fit=crop" },
          { name: "San Sebastian", pair: "Iced Latte", price: "6.00", img: "https://media.istockphoto.com/id/1837318602/photo/san-sebastian-cheesecake-close-up-photo.jpg?s=612x612&w=0&k=20&c=U3txjb-p5woNhzvzBtK8dDJnWYqasiRgGFV7pB6aauU=" },
          { name: "Mojito", pair: "Fruit Platter", price: "5.00", img: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=500&auto=format&fit=crop" }
        ]
      }
    },
    ar: {
      location: "الصويفية، عمان",
      book: "احجز الآن",
      menu: "المنيو",
      hero_sub: "عــمّــان",
      tagline: "فخامة الإطلالة والجو",
      desc: "عيش أجواء عمان من فوق بمستوى ثاني.",
      scroll: "اكتشف المنيو",
      cats: { breakfast: "ترويقة", lunch: "غدا وعشا", lounge: "سهرة وأراجيل" },
      pairingText: "جرب معها:",
      footer: {
        powered: "تم التطوير بواسطة",
        agency: "موقعجو",
        rights: "© ٢٠٢٥ أزور عمان. جميع الحقوق محفوظة."
      },
      form: {
        title: "احجز طاولتك",
        name: "الاسم الكامل",
        phone: "رقم الهاتف",
        date: "التاريخ",
        time: "الوقت",
        guests: "الضيوف",
        btn: "تأكيد الحجز",
        success: "تم استلام الطلب",
        successSub: "سنتواصل معك قريباً للتأكيد."
      },
      items: {
        breakfast: [
          { name: "منقوشة حلوم", pair: "قهوة تركية", price: "٣.٥٠", img: "https://bistrobadia.de/wp-content/uploads/2022/07/manakish-halloumi-tomate-1.jpg" },
          { name: "فتة مكدوس", pair: "عصير برتقال", price: "٤.٢٥", img: "https://tiffinandteaofficial.com/wp-content/uploads/2024/07/281122_71-2.jpg" },
          { name: "قهوة تركية", pair: "كيكة تمر", price: "٣.٠٠", img: "https://images.unsplash.com/photo-1661685249316-a06e692e1cb2?w=500&auto=format&fit=crop" }
        ],
        lunch: [
          { name: "ريب آي ستيك", pair: "واين أحمر", price: "٢٨.٠٠", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&auto=format&fit=crop" },
          { name: "أزور برجر", pair: "موخيتو مدخن", price: "١٤.٠٠", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop" },
          { name: "تشيكن ألفيردو", pair: "واين أبيض", price: "١٢.٠٠", img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&auto=format&fit=crop" }
        ],
        lounge: [
          { name: "أراجيل أزور", pair: "شاي مغربي", price: "١٢.٠٠", img: "https://images.unsplash.com/photo-1662805522314-d316b95046b1?w=500&auto=format&fit=crop" },
          { name: "سان سباستيان", pair: "لاتيه مثلج", price: "٦.٠٠", img: "https://media.istockphoto.com/id/1837318602/photo/san-sebastian-cheesecake-close-up-photo.jpg?s=612x612&w=0&k=20&c=U3txjb-p5woNhzvzBtK8dDJnWYqasiRgGFV7pB6aauU=" },
          { name: "موخيتو", pair: "سلطة فواكه", price: "٥.٠٠", img: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=500&auto=format&fit=crop" }
        ]
      }
    }
  };

  const current = t[lang];
  const isRTL = lang === 'ar';

  // ANIMATION VARIANTS
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      dir={isRTL ? 'rtl' : 'ltr'} 
      className={`min-h-screen bg-[#111] text-[#e5e5e5] font-sans selection:bg-[#d4af37] selection:text-black relative overflow-x-hidden`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Tajawal:wght@300;400;700;800&family=Montserrat:wght@300;400;600&display=swap');
        .font-logo { font-family: 'Cinzel', serif; }
        .font-body-en { font-family: 'Montserrat', sans-serif; }
        .font-body-ar { font-family: 'Tajawal', sans-serif; }
        .text-gold { color: #d4af37; }
        .bg-gold { background-color: #d4af37; }
        .border-gold { border-color: #d4af37; }
        .moon-glow { box-shadow: 0 0 60px 20px rgba(212, 175, 55, 0.15); }
        .perspective-1000 { perspective: 1000px; }
        input::-webkit-calendar-picker-indicator { filter: invert(1); cursor: pointer; }
      `}</style>

      {/* =========================================
          GLOBAL FANCY NAVBAR (FIXED)
         ========================================= */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-white/5 ${scrolled ? 'bg-[#111]/90 backdrop-blur-md py-3' : 'bg-transparent py-6'}`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
            
           {/* Brand / Logo */}
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-black font-bold font-logo text-xs">
                 A
              </div>
              <span className={`font-logo text-lg md:text-xl tracking-widest text-gold ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'} transition-opacity`}>AZURE</span>
           </div>

           {/* Center Links (Desktop) */}
           <div className={`hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>
              <a href="#" className="hover:text-gold transition-colors">{current.menu}</a>
              <div className="w-1 h-1 bg-white/20 rounded-full"></div>
              <a href="#" className="hover:text-gold transition-colors">{current.location}</a>
           </div>

           {/* Actions */}
           <div className="flex items-center gap-4">
              <button 
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} 
                className={`flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest hover:text-gold transition-colors ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}
              >
                 <Globe size={14} /> {lang === 'en' ? 'عربي' : 'EN'}
              </button>
              
              <button 
                onClick={() => setIsBookingOpen(true)}
                className={`bg-gold text-black px-5 py-2 rounded-sm text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}
              >
                 {current.book}
              </button>
           </div>
        </div>
      </motion.nav>

      {/* =========================================
          SECTION 1: THE GRAND HEADER
         ========================================= */}
      <header className="relative w-full h-[85vh] lg:h-screen flex flex-col items-center justify-center overflow-hidden border-b border-white/5 pt-20">
         
         <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0 z-0"
         >
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 z-10"></div>
             <div className="absolute inset-0 bg-gradient-to-b from-[#111]/80 via-[#111]/60 to-[#111] z-20"></div>
             <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000" className="w-full h-full object-cover opacity-40" alt="Azure Atmosphere" />
         </motion.div>

         <div className="relative z-30 text-center space-y-6 px-4">
             <motion.div 
               initial={{ opacity: 0, scale: 0.5 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1.5, ease: "easeOut" }}
               className="w-24 h-24 mx-auto rounded-full bg-[#d4af37] moon-glow relative mb-8"
             >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-40"></div>
             </motion.div>

             <motion.h1 
               variants={fadeInUp}
               initial="hidden"
               animate="visible"
               className="font-logo text-6xl md:text-9xl text-gold tracking-widest leading-none drop-shadow-2xl"
             >
                AZURE
             </motion.h1>

             <motion.div 
               variants={fadeInUp}
               initial="hidden"
               animate="visible"
               transition={{ delay: 0.3 }}
               className="flex items-center justify-center gap-4 opacity-90"
             >
                 <div className="h-[1px] w-12 bg-gold"></div>
                 <span className="font-body-en text-sm md:text-lg tracking-[0.5em] text-white uppercase">{current.hero_sub}</span>
                 <div className="h-[1px] w-12 bg-gold"></div>
             </motion.div>
         </div>

         <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ delay: 1, duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-2 z-30 opacity-60"
         >
            <span className={`text-[10px] uppercase tracking-widest ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>{current.scroll}</span>
            <ChevronDown className="text-gold" />
         </motion.div>
      </header>


      {/* =========================================
          SECTION 2: THE MENU SOLVER
         ========================================= */}
      <div className="relative z-20 bg-[#111] py-12 md:py-24">
         <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-12 gap-12">
            
            {/* LEFT COLUMN: Controls & Menu */}
            <div className="lg:col-span-5 space-y-8">
               <div className={lang === 'ar' ? 'font-body-ar' : 'font-body-en'}>
                  <h2 className="text-3xl text-white mb-4 font-light border-l-4 border-gold pl-4">{current.tagline}</h2>
                  <p className="text-gray-400 leading-relaxed text-sm">{current.desc}</p>
               </div>

               {/* CATEGORY TABS */}
               <div className="flex bg-[#222] p-1 rounded-xl">
                  {categories.map((cat) => (
                     <button 
                       key={cat.id}
                       onClick={() => { setActiveCategory(cat.id); setExpandedItem(null); }}
                       className={`flex-1 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all relative ${
                         activeCategory === cat.id ? 'text-black' : 'text-gray-500 hover:text-gray-300'
                       } ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}
                     >
                        {activeCategory === cat.id && (
                           <motion.div layoutId="activeTab" className="absolute inset-0 bg-gold rounded-lg shadow-lg shadow-gold/20" />
                        )}
                        <span className="relative z-10 flex items-center justify-center gap-2">
                           {cat.icon} {current.cats[cat.id]}
                        </span>
                     </button>
                  ))}
               </div>

               {/* DYNAMIC IMAGE BANNER (MOBILE ONLY) */}
               <div className="lg:hidden w-full h-56 rounded-xl overflow-hidden relative border border-white/10 my-6 shadow-2xl">
                  <AnimatePresence mode='wait'>
                     <motion.img 
                        key={currentImage}
                        src={currentImage}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full object-cover"
                     />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent"></div>
               </div>

               {/* MENU ITEMS LIST */}
               <motion.div 
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  key={activeCategory}
                  className="space-y-3"
               >
                  {current.items[activeCategory].map((item, idx) => (
                     <motion.div 
                       key={idx}
                       variants={fadeInUp}
                       onClick={() => {
                         setExpandedItem(expandedItem === idx ? null : idx);
                         setCurrentImage(item.img); 
                       }}
                       className={`cursor-pointer bg-[#1a1a1a] border border-white/5 rounded-xl overflow-hidden transition-all duration-300 ${expandedItem === idx ? 'border-gold/40 bg-[#222]' : 'hover:border-white/20'}`}
                     >
                        <div className="p-4 flex justify-between items-center">
                           <div>
                              <p className={`text-sm font-bold text-gray-200 ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>{item.name}</p>
                              <p className="text-xs text-gold mt-1">{item.price} JD</p>
                           </div>
                           <motion.div animate={{ rotate: expandedItem === idx ? 90 : 0, color: expandedItem === idx ? '#d4af37' : '#6b7280' }}>
                                <PlusCircle size={18} />
                           </motion.div>
                        </div>
                        
                        <AnimatePresence>
                           {expandedItem === idx && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="bg-[#111] border-t border-white/5"
                              >
                                 <div className="p-3 flex items-center gap-3">
                                    <div className="p-2 bg-gold/10 rounded-full text-gold">
                                       <Wine size={16} />
                                    </div>
                                    <div>
                                       <p className={`text-[10px] text-gray-500 uppercase tracking-widest ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>{current.pairingText}</p>
                                       <p className={`text-sm font-bold text-white ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>{item.pair}</p>
                                    </div>
                                 </div>
                              </motion.div>
                           )}
                        </AnimatePresence>
                     </motion.div>
                  ))}
               </motion.div>
            </div>

            {/* RIGHT COLUMN: 3D IMAGE (DESKTOP) */}
            <div className="lg:col-span-7 relative h-[600px] hidden lg:block perspective-1000">
               <AnimatePresence mode='wait'>
                  <motion.div 
                    key={currentImage}
                    initial={{ opacity: 0, rotateY: 10, scale: 0.95 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    exit={{ opacity: 0, rotateY: -10, scale: 0.95 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)` 
                    }}
                  >
                     <div className="relative w-full h-full rounded-t-[200px] border border-white/10 overflow-hidden shadow-2xl bg-[#151515]">
                        <img src={currentImage} alt="Menu Feature" className="w-full h-full object-cover opacity-90" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-80"></div>
                        <div className="absolute bottom-12 right-12 bg-black/60 backdrop-blur-md p-6 rounded-2xl border border-gold/30">
                           <div className="flex items-center gap-4 text-gold">
                              <Star fill="currentColor" size={20} />
                              <span className={`text-lg font-bold text-white ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>{current.cats[activeCategory]}</span>
                           </div>
                        </div>
                     </div>
                  </motion.div>
               </AnimatePresence>
            </div>
         </div>
      </div>

      {/* =========================================
          SECTION 3: THE MAWQEIJO FOOTER
         ========================================= */}
      <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-8 relative z-20">
         <div className="container mx-auto px-6">
            
            {/* Top Footer: Brand & Socials */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
               <div className="text-center md:text-left">
                  <h2 className="font-logo text-3xl text-gold mb-2">AZURE</h2>
                  <p className="text-gray-500 text-xs uppercase tracking-widest">{current.hero_sub}</p>
               </div>
               
               <div className="flex gap-6 text-gray-400">
                  <a href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
                  <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
                  <a href="#" className="hover:text-gold transition-colors"><MapPin size={20} /></a>
                  <a href="#" className="hover:text-gold transition-colors"><Phone size={20} /></a>
               </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-white/5 mb-8"></div>

            {/* Bottom Footer: Copyright & MAWQEIJO Signature */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
               <p className={`text-[10px] text-gray-600 uppercase tracking-wider ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>
                  {current.footer.rights}
               </p>

               <div className="flex items-center gap-2 group cursor-pointer">
                  <span className={`text-[10px] text-gray-600 uppercase tracking-widest group-hover:text-gray-400 transition-colors ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>
                     {current.footer.powered}
                  </span>
                  <div className="px-3 py-1 bg-white/5 border border-white/5 rounded text-[10px] font-bold text-gold tracking-[0.2em] uppercase group-hover:bg-gold group-hover:text-black transition-all font-body-en">
                     {current.footer.agency}
                  </div>
               </div>
            </div>
         </div>
      </footer>

      {/* =========================================
          INTERACTIVE BOOKING MODAL
         ========================================= */}
      <AnimatePresence>
         {isBookingOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
               {/* Backdrop */}
               <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsBookingOpen(false)}
                  className="absolute inset-0 bg-black/80 backdrop-blur-sm"
               />

               {/* Modal */}
               <motion.div 
                  initial={{ y: 50, opacity: 0, scale: 0.95 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 50, opacity: 0, scale: 0.95 }}
                  className="relative w-full max-w-md bg-[#1a1a1a] border border-gold/30 shadow-2xl overflow-hidden rounded-sm"
               >
                   {/* Modal Close */}
                   <button 
                     onClick={() => setIsBookingOpen(false)}
                     className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors z-20"
                   >
                       <X size={20} />
                   </button>

                   {/* Modal Content */}
                   <div className={`p-8 ${lang === 'ar' ? 'font-body-ar' : 'font-body-en'}`}>
                       
                       {bookingStatus === 'success' ? (
                           <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                               <motion.div 
                                 initial={{ scale: 0 }} animate={{ scale: 1 }}
                                 className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center text-gold"
                               >
                                   <Check size={32} />
                               </motion.div>
                               <h3 className="text-2xl font-bold text-white">{current.form.success}</h3>
                               <p className="text-gray-400 text-sm max-w-xs">{current.form.successSub}</p>
                               <button 
                                 onClick={() => { setIsBookingOpen(false); setBookingStatus('idle'); }}
                                 className="mt-6 text-xs uppercase tracking-widest text-gold hover:text-white border-b border-gold pb-1"
                               >
                                  {lang === 'en' ? 'Close' : 'إغلاق'}
                               </button>
                           </div>
                       ) : (
                           <>
                             <div className="text-center mb-8">
                                <h3 className="text-2xl font-bold text-white mb-2">{current.form.title}</h3>
                                <div className="h-[2px] w-12 bg-gold mx-auto"></div>
                             </div>

                             <form onSubmit={handleBookingSubmit} className="space-y-5">
                                 {/* Inputs */}
                                 <div className="space-y-1">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500">{current.form.name}</label>
                                    <input type="text" required className="w-full bg-[#111] border-b border-white/20 text-white p-3 text-sm focus:border-gold outline-none transition-colors" />
                                 </div>

                                 <div className="space-y-1">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500">{current.form.phone}</label>
                                    <input type="tel" required className="w-full bg-[#111] border-b border-white/20 text-white p-3 text-sm focus:border-gold outline-none transition-colors" />
                                 </div>

                                 <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500"><Calendar size={12}/> {current.form.date}</label>
                                        <input type="date" required className="w-full bg-[#111] border-b border-white/20 text-white p-3 text-sm focus:border-gold outline-none transition-colors" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500"><Clock size={12}/> {current.form.time}</label>
                                        <input type="time" required className="w-full bg-[#111] border-b border-white/20 text-white p-3 text-sm focus:border-gold outline-none transition-colors" />
                                    </div>
                                 </div>

                                 {/* Guests Stepper */}
                                 <div className="space-y-2 pt-2">
                                     <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500"><Users size={12}/> {current.form.guests}</label>
                                     <div className="flex items-center justify-between bg-[#111] p-3 border-b border-white/20">
                                         <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} className="text-gray-400 hover:text-white"><MinusCircle size={20}/></button>
                                         <span className="text-white font-bold">{guests}</span>
                                         <button type="button" onClick={() => setGuests(guests + 1)} className="text-gold hover:text-white"><PlusCircle size={20}/></button>
                                     </div>
                                 </div>

                                 <button 
                                   type="submit" 
                                   disabled={bookingStatus === 'loading'}
                                   className="w-full bg-gold text-black font-bold uppercase tracking-widest py-4 mt-4 hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                 >
                                     {bookingStatus === 'loading' ? (lang === 'en' ? 'Processing...' : 'جاري الحجز...') : current.form.btn}
                                 </button>
                             </form>
                           </>
                       )}
                   </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>

    </div>
  );
};

export default AzureHero;