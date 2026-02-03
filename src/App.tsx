import { useState, useEffect, useRef, createContext, useContext } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Menu, X, ChevronDown, ArrowRight, Sparkles, Gift, Shirt, Coffee, Image, Palette, Heart, Check, Play, ChevronLeft, ChevronRight, Quote, Clock, Users, Award, Zap, Mail } from 'lucide-react';

// Context for current page
const PageContext = createContext<{ currentPage: string; setCurrentPage: (page: string) => void }>({
  currentPage: 'home',
  setCurrentPage: () => {},
});

// Floating shapes component
const FloatingShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"
      animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
      animate={{ x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    />
    <motion.div
      className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-full blur-3xl"
      animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.15, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
    />
  </div>
);

// Animated text reveal
const AnimatedText = ({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) => {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-2"
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.6, delay: delay + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

// Magnetic button
const MagneticButton = ({ children, onClick, className = "", primary = false }: { children: React.ReactNode; onClick?: () => void; className?: string; primary?: boolean }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.3);
    y.set((e.clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative overflow-hidden ${primary ? 'bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white animate-gradient' : 'bg-white/10 text-white border border-white/20'} px-8 py-4 rounded-full font-semibold text-lg transition-all ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {primary && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600"
          initial={{ x: '100%' }}
          whileHover={{ x: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
};

// Service card with 3D effect
const ServiceCard = ({ icon: Icon, title, description, color, delay = 0 }: { icon: React.ElementType; title: string; description: string; color: string; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const isInView = useInView(ref, { once: true });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setRotateY((e.clientX - centerX) / 20);
    setRotateX(-(e.clientY - centerY) / 20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const gradients: Record<string, string> = {
    purple: 'from-purple-500 to-pink-500',
    blue: 'from-blue-500 to-cyan-500',
    orange: 'from-orange-500 to-yellow-500',
    green: 'from-green-500 to-emerald-500',
    pink: 'from-pink-500 to-rose-500',
    cyan: 'from-cyan-500 to-teal-500',
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      style={{ transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 cursor-pointer transition-all duration-500 hover:border-white/30"
    >
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${gradients[color]} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}
      />
      <motion.div
        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradients[color]} flex items-center justify-center mb-6`}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <Icon className="w-8 h-8 text-white" />
      </motion.div>
      <h3 className="text-2xl font-bold text-white mb-3 font-display">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
      <motion.div
        className="mt-6 flex items-center text-white/60 group-hover:text-white transition-colors"
        whileHover={{ x: 5 }}
      >
        Learn more <ArrowRight className="w-4 h-4 ml-2" />
      </motion.div>
    </motion.div>
  );
};

// Portfolio item
const PortfolioItem = ({ image, title, category, onClick }: { image: string; title: string; category: string; onClick: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      layout
      onClick={onClick}
      className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
    >
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
      >
        <span className="text-purple-400 text-sm font-medium">{category}</span>
        <h4 className="text-white text-xl font-bold mt-1">{title}</h4>
      </motion.div>
    </motion.div>
  );
};

// Counter animation
const AnimatedCounter = ({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-5xl md:text-6xl font-bold gradient-text font-display">
      {prefix}{count}{suffix}
    </span>
  );
};

// Timeline step
const TimelineStep = ({ number, title, description, isActive }: { number: number; title: string; description: string; isActive: boolean }) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className={`relative pl-12 pb-12 border-l-2 ${isActive ? 'border-purple-500' : 'border-white/20'} transition-colors duration-500`}
  >
    <motion.div
      className={`absolute left-0 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center font-bold ${isActive ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-white/10 text-white/50'} transition-all duration-500`}
      animate={isActive ? { scale: [1, 1.2, 1] } : {}}
      transition={{ duration: 0.5 }}
    >
      {number}
    </motion.div>
    <h4 className={`text-xl font-bold ${isActive ? 'text-white' : 'text-white/50'} transition-colors mb-2`}>{title}</h4>
    <p className={`${isActive ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>{description}</p>
  </motion.div>
);

// Before/After Slider
const BeforeAfterSlider = ({ beforeImage, afterImage }: { beforeImage: string; afterImage: string }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
      <img src={afterImage} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img src={beforeImage} alt="Before" className="absolute inset-0 w-full h-full object-cover" style={{ width: `${100 / sliderPosition * 100}%` }} />
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={(e) => setSliderPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
      />
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-5"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
          <ChevronLeft className="w-4 h-4 text-gray-800" />
          <ChevronRight className="w-4 h-4 text-gray-800" />
        </div>
      </div>
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-white text-sm">Before</div>
      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-white text-sm">After</div>
    </div>
  );
};

// Lightbox
const Lightbox = ({ images, currentIndex, onClose, onNext, onPrev }: { images: { image: string; title: string }[]; currentIndex: number; onClose: () => void; onNext: () => void; onPrev: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
    onClick={onClose}
  >
    <button onClick={onClose} className="absolute top-6 right-6 text-white/60 hover:text-white z-50">
      <X className="w-8 h-8" />
    </button>
    <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
      <ChevronLeft className="w-6 h-6" />
    </button>
    <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
      <ChevronRight className="w-6 h-6" />
    </button>
    <motion.div
      key={currentIndex}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="max-w-5xl max-h-[80vh] mx-4"
      onClick={(e) => e.stopPropagation()}
    >
      <img src={images[currentIndex].image} alt={images[currentIndex].title} className="max-w-full max-h-[70vh] object-contain rounded-lg" />
      <p className="text-white text-center mt-4 text-xl font-semibold">{images[currentIndex].title}</p>
    </motion.div>
  </motion.div>
);

// Navigation
const Navigation = () => {
  const { currentPage, setCurrentPage } = useContext(PageContext);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About', 'Services', 'Portfolio', 'Contact'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white font-display">Art of Customization</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.button
                key={item}
                onClick={() => setCurrentPage(item.toLowerCase())}
                whileHover={{ y: -2 }}
                className={`relative text-sm font-medium transition-colors ${currentPage === item.toLowerCase() ? 'text-white' : 'text-white/60 hover:text-white'}`}
              >
                {item}
                {currentPage === item.toLowerCase() && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500"
                  />
                )}
              </motion.button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:09762860860" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm">097628 60860</span>
            </a>
            <MagneticButton primary onClick={() => setCurrentPage('contact')}>
              Get Quote
            </MagneticButton>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-6 py-6 space-y-4">
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  onClick={() => { setCurrentPage(item.toLowerCase()); setIsOpen(false); }}
                  whileHover={{ x: 10 }}
                  className={`block text-lg font-medium ${currentPage === item.toLowerCase() ? 'text-white' : 'text-white/60'}`}
                >
                  {item}
                </motion.button>
              ))}
              <div className="pt-4 border-t border-white/10">
                <a href="tel:09762860860" className="flex items-center gap-2 text-white">
                  <Phone className="w-5 h-5" />
                  097628 60860
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// WhatsApp Button
const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/919762860860"
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    whileHover={{ scale: 1.1 }}
    className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30"
  >
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute inset-0 bg-green-500 rounded-full opacity-30"
    />
    <MessageCircle className="w-7 h-7 text-white relative z-10" />
  </motion.a>
);

// Hero Section
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const { setCurrentPage } = useContext(PageContext);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set((e.clientX - window.innerWidth / 2) / 50);
    mouseY.set((e.clientY - window.innerHeight / 2) / 50);
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
      onMouseMove={handleMouseMove}
    >
      <FloatingShapes />
      
      <motion.div style={{ y, opacity }} className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-6 py-2 mb-8"
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-white/80 text-sm">Premium Custom Printing in Kothrud, Pune</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 font-display leading-tight">
          <AnimatedText text="Turn Your Ideas Into" delay={0.3} />
          <br />
          <span className="gradient-text">
            <AnimatedText text="Stunning Creations" delay={0.8} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto"
        >
          Custom t-shirts, personalized gifts, premium printing — crafted with passion and precision for those who appreciate the art of customization.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton primary onClick={() => setCurrentPage('contact')}>
            <Sparkles className="w-5 h-5" />
            Start Your Project
          </MagneticButton>
          <MagneticButton onClick={() => setCurrentPage('portfolio')}>
            <Play className="w-5 h-5" />
            View Our Work
          </MagneticButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center text-white/40"
          >
            <span className="text-sm mb-2">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative elements with parallax */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="absolute top-1/4 left-10 w-20 h-20 border border-purple-500/30 rounded-2xl rotate-12"
      />
      <motion.div
        style={{ x: useTransform(mouseX, v => v * -1), y: useTransform(mouseY, v => v * -1) }}
        className="absolute bottom-1/4 right-10 w-32 h-32 border border-pink-500/30 rounded-full"
      />
    </section>
  );
};

// Services section for home page
const ServicesPreview = () => {
  const services = [
    { icon: Shirt, title: "Custom T-Shirts", description: "Premium quality printed tees with your designs, logos, or artwork.", color: "purple" },
    { icon: Gift, title: "Personalized Gifts", description: "Unique gifts for every occasion — mugs, frames, keychains, and more.", color: "pink" },
    { icon: Coffee, title: "Corporate Merchandise", description: "Branded items for your business — uniforms, promotional products.", color: "blue" },
    { icon: Image, title: "Photo Printing", description: "High-resolution prints on canvas, acrylic, metal, and premium paper.", color: "orange" },
    { icon: Palette, title: "Design Services", description: "Professional design assistance to bring your vision to life.", color: "cyan" },
    { icon: Heart, title: "Wedding Specials", description: "Custom wedding invites, favors, and personalized couple gifts.", color: "green" },
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <FloatingShapes />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 font-medium mb-4 block">What We Create</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white font-display mb-6">Our Services</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">From concept to creation, we bring your personalized products to life with premium quality and attention to detail.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ServiceCard key={i} {...service} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Stats section
const StatsSection = () => {
  const stats = [
    { value: 5000, suffix: "+", label: "Happy Customers" },
    { value: 10000, suffix: "+", label: "Products Created" },
    { value: 8, suffix: " Yrs", label: "Experience" },
    { value: 100, suffix: "%", label: "Satisfaction Rate" },
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-purple-900/50 via-pink-900/50 to-orange-900/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-gray-400 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials
const TestimonialsSection = () => {
  const testimonials = [
    { name: "Priya Sharma", role: "Event Planner", text: "The quality of custom t-shirts for our corporate event was exceptional. Everyone loved them!", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
    { name: "Rahul Deshmukh", role: "Startup Founder", text: "Art of Customization helped us create amazing merchandise for our brand launch. Highly recommended!", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
    { name: "Anjali Kulkarni", role: "Teacher", text: "Ordered personalized gifts for my students. The attention to detail was remarkable!", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
  ];

  const [current, setCurrent] = useState(0);

  return (
    <section className="py-32 bg-black relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-pink-400 font-medium mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-display">What Our Clients Say</h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12"
            >
              <Quote className="w-12 h-12 text-purple-400 mx-auto mb-6" />
              <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed">{testimonials[current].text}</p>
              <div className="flex items-center justify-center gap-4">
                <img src={testimonials[current].avatar} alt={testimonials[current].name} className="w-14 h-14 rounded-full object-cover" />
                <div className="text-left">
                  <h4 className="text-white font-semibold">{testimonials[current].name}</h4>
                  <p className="text-gray-400 text-sm">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all ${current === i ? 'bg-purple-500 w-8' : 'bg-white/30'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  const { setCurrentPage } = useContext(PageContext);
  
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 animate-gradient" />
      <FloatingShapes />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white font-display mb-6">
            Ready to Create Something Amazing?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Let's turn your ideas into beautiful, personalized products. Get in touch today!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton className="bg-white text-gray-900 hover:bg-gray-100" onClick={() => setCurrentPage('contact')}>
              Get Your Free Quote
              <ArrowRight className="w-5 h-5" />
            </MagneticButton>
            <a href="https://wa.me/919762860860" target="_blank" rel="noopener noreferrer">
              <MagneticButton className="bg-green-500 border-green-500">
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </MagneticButton>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const { setCurrentPage } = useContext(PageContext);
  
  return (
    <footer className="bg-black border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white font-display">Art of Customization</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">Premium custom printing and personalized gifting services in Kothrud, Pune. Transforming your ideas into stunning creations since 2016.</p>
            <div className="flex gap-4">
              <a href="https://wa.me/919762860860" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:bg-green-500 hover:text-white transition-all">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="tel:09762860860" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:bg-purple-500 hover:text-white transition-all">
                <Phone className="w-5 h-5" />
              </a>
              <a href="mailto:contact@artofcustomization.com" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:bg-pink-500 hover:text-white transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <button onClick={() => setCurrentPage(item.toLowerCase())} className="text-gray-400 hover:text-white transition-colors">{item}</button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Kothrud, Pune, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-purple-400" />
                <a href="tel:09762860860" className="hover:text-white transition-colors">097628 60860</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-purple-400" />
                <span>Mon - Sat: 10AM - 8PM</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-gray-500">
          <p>© 2024 Art of Customization. All rights reserved. | Made with ❤️ in Pune</p>
        </div>
      </div>
    </footer>
  );
};

// ==================== PAGES ====================

// Home Page
const HomePage = () => (
  <>
    <HeroSection />
    <ServicesPreview />
    <StatsSection />
    
    {/* Before/After section */}
    <section className="py-32 bg-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-medium mb-4 block">See The Difference</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-display mb-6">Before & After</h2>
          <p className="text-gray-400 text-xl">Slide to see the transformation from plain to personalized.</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <BeforeAfterSlider
            beforeImage="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop"
            afterImage="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&h=600&fit=crop"
          />
        </motion.div>
      </div>
    </section>
    
    <TestimonialsSection />
    <CTASection />
  </>
);

// About Page
const AboutPage = () => {
  const timeline = [
    { year: "2016", title: "The Beginning", description: "Started with a small printing machine and big dreams in Kothrud, Pune." },
    { year: "2018", title: "Expanding Horizons", description: "Added personalized gift services and grew our client base significantly." },
    { year: "2020", title: "Digital Transformation", description: "Launched online ordering and virtual design consultations." },
    { year: "2024", title: "Premium Studio", description: "Established as Pune's premier custom printing destination with state-of-the-art equipment." },
  ];

  const values = [
    { icon: Award, title: "Quality First", description: "We never compromise on the quality of materials or printing." },
    { icon: Users, title: "Customer Centric", description: "Your satisfaction is our top priority in every project." },
    { icon: Zap, title: "Quick Turnaround", description: "Fast delivery without sacrificing quality or attention to detail." },
    { icon: Heart, title: "Passion Driven", description: "We love what we do, and it shows in every creation." },
  ];

  return (
    <div className="pt-24 bg-black min-h-screen">
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <FloatingShapes />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-purple-400 font-medium mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white font-display mb-8">
              About <span className="gradient-text">Art of Customization</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We're a passionate team of creative minds dedicated to transforming your ideas into personalized masterpieces. Based in the heart of Kothrud, Pune, we've been crafting custom products that tell stories since 2016.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story section with scroll animation */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white font-display mb-6">
                Crafting Dreams Into Reality
              </h2>
              <p className="text-gray-400 text-lg mb-6">
                What started as a small passion project has evolved into Pune's most trusted customization studio. We believe every product tells a story, and we're here to help you tell yours.
              </p>
              <p className="text-gray-400 text-lg mb-8">
                From custom t-shirts for college events to corporate merchandise for Fortune 500 companies, we've done it all with the same level of dedication and attention to detail.
              </p>
              <div className="flex gap-8">
                <div>
                  <span className="text-4xl font-bold gradient-text">8+</span>
                  <p className="text-gray-500">Years Experience</p>
                </div>
                <div>
                  <span className="text-4xl font-bold gradient-text">5K+</span>
                  <p className="text-gray-500">Happy Clients</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop"
                  alt="Our Studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-pink-400 font-medium mb-4 block">Our Journey</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-display">The Timeline</h2>
          </motion.div>

          <div className="relative">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative pl-12 pb-12 border-l-2 border-purple-500/30 last:pb-0"
              >
                <div className="absolute left-0 -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                <span className="text-purple-400 font-bold text-lg">{item.year}</span>
                <h3 className="text-2xl font-bold text-white mt-1 mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 font-medium mb-4 block">What Drives Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-display">Our Values</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="text-center p-8 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

// Services Page
const ServicesPage = () => {
  const [activeStep, setActiveStep] = useState(1);
  const { setCurrentPage } = useContext(PageContext);

  const services = [
    {
      icon: Shirt,
      title: "Custom T-Shirts & Apparel",
      description: "Premium quality printed t-shirts, hoodies, polo shirts, and more. Perfect for events, teams, or personal style.",
      features: ["DTG Printing", "Screen Printing", "Sublimation", "Embroidery"],
      color: "purple",
      image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=400&fit=crop"
    },
    {
      icon: Gift,
      title: "Personalized Gifts",
      description: "Unique gifts for birthdays, anniversaries, weddings, and special occasions. Make every moment memorable.",
      features: ["Photo Frames", "Mugs & Bottles", "Keychains", "Cushions"],
      color: "pink",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&h=400&fit=crop"
    },
    {
      icon: Coffee,
      title: "Corporate Merchandise",
      description: "Professional branded merchandise for your business. From uniforms to promotional items.",
      features: ["Employee Uniforms", "Event Merch", "Promotional Items", "Bulk Orders"],
      color: "blue",
      image: "https://images.unsplash.com/photo-1541591425126-4e6dcb84f4b4?w=600&h=400&fit=crop"
    },
    {
      icon: Image,
      title: "Photo Printing & Art",
      description: "Turn your photos into stunning wall art with our premium printing options.",
      features: ["Canvas Prints", "Acrylic Prints", "Metal Prints", "Photo Books"],
      color: "orange",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&h=400&fit=crop"
    },
    {
      icon: Palette,
      title: "Design Services",
      description: "Don't have a design? Our creative team will help bring your vision to life.",
      features: ["Logo Design", "Artwork Creation", "Photo Editing", "Layout Design"],
      color: "cyan",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop"
    },
    {
      icon: Heart,
      title: "Wedding & Event Specials",
      description: "Make your special day even more memorable with custom wedding merchandise.",
      features: ["Wedding Invites", "Couple Gifts", "Party Favors", "Event Banners"],
      color: "green",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop"
    },
  ];

  const steps = [
    { number: 1, title: "Share Your Idea", description: "Tell us what you want to create. Share designs, photos, or just describe your vision." },
    { number: 2, title: "Get a Quote", description: "We'll provide a detailed quote based on your requirements and quantity." },
    { number: 3, title: "Design Approval", description: "Review the mockup and approve the design before we proceed." },
    { number: 4, title: "Production", description: "Your products are crafted with care using premium materials." },
    { number: 5, title: "Delivery", description: "Pick up from our store or get it delivered to your doorstep." },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const newStep = Math.min(5, Math.max(1, Math.floor(scrollPos / 200) + 1));
      setActiveStep(newStep);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="pt-24 bg-black min-h-screen">
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <FloatingShapes />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-cyan-400 font-medium mb-4 block">What We Offer</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white font-display mb-8">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              From custom apparel to personalized gifts, we offer a complete range of customization services to make your ideas come to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative aspect-[4/3] rounded-3xl overflow-hidden"
                  >
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </motion.div>
                </div>
                
                <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${service.color}-500 to-${service.color}-600 flex items-center justify-center mb-6`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white font-display mb-4">{service.title}</h3>
                  <p className="text-gray-400 text-lg mb-6">{service.description}</p>
                  <ul className="grid grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-gray-300">
                        <Check className="w-5 h-5 text-green-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <MagneticButton primary onClick={() => setCurrentPage('contact')}>
                    Get Quote <ArrowRight className="w-5 h-5" />
                  </MagneticButton>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-orange-400 font-medium mb-4 block">Simple Process</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-display">How It Works</h2>
          </motion.div>

          <div className="relative">
            {steps.map((step, i) => (
              <TimelineStep
                key={i}
                number={step.number}
                title={step.title}
                description={step.description}
                isActive={activeStep >= step.number}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

// Portfolio Page
const PortfolioPage = () => {
  const [filter, setFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const categories = ['all', 't-shirts', 'gifts', 'corporate', 'photos', 'wedding'];

  const portfolioItems = [
    { image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=600&fit=crop", title: "Custom Band Tee", category: "t-shirts" },
    { image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&h=600&fit=crop", title: "Birthday Gift Set", category: "gifts" },
    { image: "https://images.unsplash.com/photo-1541591425126-4e6dcb84f4b4?w=600&h=600&fit=crop", title: "Startup Merch", category: "corporate" },
    { image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&h=600&fit=crop", title: "Canvas Portrait", category: "photos" },
    { image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=600&fit=crop", title: "Wedding Invites", category: "wedding" },
    { image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=600&fit=crop", title: "Event T-Shirts", category: "t-shirts" },
    { image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600&h=600&fit=crop", title: "Custom Mugs", category: "gifts" },
    { image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop", title: "Branded Shoes", category: "corporate" },
    { image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop", title: "Nature Print", category: "photos" },
    { image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=600&fit=crop", title: "Wedding Favors", category: "wedding" },
    { image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&h=600&fit=crop", title: "Vintage Tee Design", category: "t-shirts" },
    { image: "https://images.unsplash.com/photo-1531685250784-7569952593d2?w=600&h=600&fit=crop", title: "Photo Collage", category: "photos" },
  ];

  const filteredItems = filter === 'all' ? portfolioItems : portfolioItems.filter(item => item.category === filter);

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setLightboxOpen(true);
  };

  return (
    <div className="pt-24 bg-black min-h-screen">
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <FloatingShapes />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-pink-400 font-medium mb-4 block">Our Work</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white font-display mb-8">
              <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Browse through our collection of custom creations. Each piece is crafted with love and attention to detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full font-medium capitalize transition-all ${
                  filter === cat
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredItems.map((item, i) => (
                <PortfolioItem
                  key={item.title}
                  {...item}
                  onClick={() => openLightbox(i)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={filteredItems}
            currentIndex={currentImage}
            onClose={() => setLightboxOpen(false)}
            onNext={() => setCurrentImage((prev) => (prev + 1) % filteredItems.length)}
            onPrev={() => setCurrentImage((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)}
          />
        )}
      </AnimatePresence>

      <CTASection />
    </div>
  );
};

// Contact Page
const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [focused, setFocused] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="pt-24 bg-black min-h-screen">
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <FloatingShapes />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-green-400 font-medium mb-4 block">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white font-display mb-8">
              <span className="gradient-text">Contact Us</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Ready to start your project? Get in touch with us today and let's create something amazing together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-bold text-white font-display mb-8">Get Your Free Quote</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { name: 'name', label: 'Your Name', type: 'text' },
                  { name: 'email', label: 'Email Address', type: 'email' },
                  { name: 'phone', label: 'Phone Number', type: 'tel' },
                ].map((field) => (
                  <div key={field.name} className="relative">
                    <motion.input
                      type={field.type}
                      id={field.name}
                      value={formData[field.name as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      onFocus={() => setFocused(field.name)}
                      onBlur={() => setFocused('')}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-transparent focus:outline-none focus:border-purple-500 transition-all peer"
                      placeholder={field.label}
                      required
                    />
                    <motion.label
                      htmlFor={field.name}
                      animate={{
                        y: focused === field.name || formData[field.name as keyof typeof formData] ? -28 : 0,
                        scale: focused === field.name || formData[field.name as keyof typeof formData] ? 0.85 : 1,
                        color: focused === field.name ? '#a855f7' : 'rgba(255,255,255,0.5)',
                      }}
                      className="absolute left-6 top-4 origin-left pointer-events-none"
                    >
                      {field.label}
                    </motion.label>
                  </div>
                ))}

                <div className="relative">
                  <select
                    id="service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-all appearance-none"
                    required
                  >
                    <option value="" className="bg-gray-900">Select Service</option>
                    <option value="tshirts" className="bg-gray-900">Custom T-Shirts</option>
                    <option value="gifts" className="bg-gray-900">Personalized Gifts</option>
                    <option value="corporate" className="bg-gray-900">Corporate Merchandise</option>
                    <option value="photos" className="bg-gray-900">Photo Printing</option>
                    <option value="wedding" className="bg-gray-900">Wedding Specials</option>
                    <option value="other" className="bg-gray-900">Other</option>
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 pointer-events-none" />
                </div>

                <div className="relative">
                  <motion.textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused('')}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-transparent focus:outline-none focus:border-purple-500 transition-all resize-none peer"
                    placeholder="Your Message"
                    required
                  />
                  <motion.label
                    htmlFor="message"
                    animate={{
                      y: focused === 'message' || formData.message ? -28 : 0,
                      scale: focused === 'message' || formData.message ? 0.85 : 1,
                      color: focused === 'message' ? '#a855f7' : 'rgba(255,255,255,0.5)',
                    }}
                    className="absolute left-6 top-4 origin-left pointer-events-none"
                  >
                    Tell us about your project
                  </motion.label>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white py-4 rounded-xl font-semibold text-lg relative overflow-hidden"
                >
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <Check className="w-5 h-5" />
                        Message Sent!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="submit"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                      >
                        Send Message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-bold text-white font-display mb-8">Contact Information</h2>
              
              <div className="space-y-8 mb-12">
                <motion.a
                  href="tel:09762860860"
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <p className="text-gray-400">097628 60860</p>
                    <p className="text-purple-400 text-sm mt-1">Click to call</p>
                  </div>
                </motion.a>

                <motion.a
                  href="https://wa.me/919762860860"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-green-500/50 transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">WhatsApp</h4>
                    <p className="text-gray-400">097628 60860</p>
                    <p className="text-green-400 text-sm mt-1">Chat now</p>
                  </div>
                </motion.a>

                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/10"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Location</h4>
                    <p className="text-gray-400">Kothrud, Pune</p>
                    <p className="text-gray-400">Maharashtra, India</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/10"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Business Hours</h4>
                    <p className="text-gray-400">Monday - Saturday</p>
                    <p className="text-gray-400">10:00 AM - 8:00 PM</p>
                  </div>
                </motion.div>
              </div>

              {/* Map placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="aspect-video rounded-2xl overflow-hidden relative"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30256.12067853802!2d73.78874644999999!3d18.5089631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf10c90ac62f%3A0x3e65d15d6f5d6e1!2sKothrud%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Main App
export function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <PageContext.Provider value={{ currentPage, setCurrentPage }}>
      <div className="bg-black min-h-screen text-white">
        <Navigation />
        <AnimatePresence mode="wait">
          <motion.main
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.main>
        </AnimatePresence>
        <Footer />
        <WhatsAppButton />
      </div>
    </PageContext.Provider>
  );
}
