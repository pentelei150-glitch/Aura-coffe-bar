import { motion } from "motion/react";
import { Coffee, Menu, X, Instagram, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 ${
        isScrolled ? "bg-coffee-100/80 backdrop-blur-md py-3 border-b border-coffee-900/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <Coffee className="size-6" />
          <span className="font-serif text-xl font-bold tracking-tight uppercase">Aura</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-12 font-sans text-sm font-medium uppercase tracking-widest">
          {["Experience", "Menu", "Story", "Visit"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="hover:text-coffee-accent transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:block bg-coffee-900 text-coffee-100 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-coffee-accent transition-colors"
          >
            Order Now
          </motion.button>
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-coffee-100 border-b border-coffee-900/10 p-6 flex flex-col gap-6 md:hidden"
        >
          {["Experience", "Menu", "Story", "Visit"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-2xl font-serif"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2070"
          alt="Atmospheric coffee shop"
          className="w-full h-full object-cover brightness-[0.6]"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-coffee-accent font-sans text-sm font-bold uppercase tracking-[0.3em] mb-6"
        >
          Est. 2026 — Artisan Roastery
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif text-coffee-100 leading-tight mb-8 tracking-tighter"
        >
          The Art of <br /> <span className="italic">Slow Living</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="bg-coffee-100 text-coffee-900 px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-coffee-accent hover:text-coffee-100 transition-all duration-300">
            Explore Menu
          </button>
          <button className="border border-coffee-100/30 text-coffee-100 backdrop-blur-sm px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-coffee-100 hover:text-coffee-900 transition-all duration-300">
            Our Story
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-coffee-100/50 text-[10px] uppercase tracking-widest">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-coffee-100/50 to-transparent" />
      </motion.div>
    </section>
  );
};

const FeatureSection = () => {
  return (
    <section id="experience" className="py-32 px-6 bg-coffee-100">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight tracking-tight">
            Sourced with <br /> <span className="italic text-coffee-accent">Intention.</span>
          </h2>
          <p className="text-coffee-900/70 text-lg leading-relaxed mb-10 max-w-md">
            We believe coffee is more than just a drink. It's a ritual, a moment of pause in a fast-paced world. Our beans are ethically sourced from small-batch farmers who share our passion for quality and sustainability.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-2">Single Origin</h4>
              <p className="text-sm text-coffee-900/60 text-balance">Hand-picked beans from the highlands of Ethiopia and Colombia.</p>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-2">House Roast</h4>
              <p className="text-sm text-coffee-900/60 text-balance">Roasted daily in small batches to ensure peak flavor profile.</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-[4/5] rounded-2xl overflow-hidden cinematic-shadow"
        >
          <img 
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1974" 
            alt="Barista pouring coffee" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const menuItems = [
    { name: "Velvet Latte", price: "$6.50", desc: "Double shot espresso with steamed oat milk and a hint of vanilla bean." },
    { name: "Noir Cold Brew", price: "$5.00", desc: "18-hour steep, served over a single large crystal ice sphere." },
    { name: "Aura Pour Over", price: "$7.00", desc: "Seasonal single-origin beans, brewed precisely for clarity." },
    { name: "Smoked Cortado", price: "$5.50", desc: "Equal parts espresso and milk, lightly smoked with cedar wood." },
  ];

  return (
    <section id="menu" className="py-32 px-6 bg-coffee-900 text-coffee-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif mb-4"
          >
            The Collection
          </motion.h2>
          <div className="w-20 h-px bg-coffee-accent mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-x-20 gap-y-16">
          {menuItems.map((item, i) => (
            <motion.div 
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="flex justify-between items-end mb-4">
                <h3 className="text-2xl font-serif group-hover:text-coffee-accent transition-colors">{item.name}</h3>
                <span className="text-coffee-accent font-sans font-medium">{item.price}</span>
              </div>
              <p className="text-coffee-100/50 text-sm leading-relaxed border-t border-coffee-100/10 pt-4">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <button className="border border-coffee-accent text-coffee-accent px-12 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-coffee-accent hover:text-coffee-900 transition-all duration-300">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

const GallerySection = () => {
  const images = [
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1497933321027-94483fb4a927?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=1000",
  ];

  return (
    <section className="py-32 px-6 bg-coffee-100 overflow-hidden">
      <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <h2 className="text-4xl md:text-6xl font-serif leading-tight">
          Moments <br /> <span className="italic">at Aura.</span>
        </h2>
        <a href="#" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-coffee-accent transition-colors">
          <Instagram className="size-4" /> Follow our journey
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="aspect-square rounded-xl overflow-hidden"
          >
            <img 
              src={src} 
              alt="Coffee shop lifestyle" 
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="visit" className="bg-coffee-900 text-coffee-100 pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-20 mb-32">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <Coffee className="size-8 text-coffee-accent" />
              <span className="font-serif text-3xl font-bold tracking-tight uppercase">Aura</span>
            </div>
            <p className="text-coffee-100/50 leading-relaxed mb-8">
              Crafting exceptional coffee experiences in the heart of the city. Join us for a moment of refined tranquility.
            </p>
            <div className="flex gap-4">
              <div className="size-10 rounded-full border border-coffee-100/20 flex items-center justify-center hover:border-coffee-accent hover:text-coffee-accent transition-colors cursor-pointer">
                <Instagram className="size-5" />
              </div>
              <div className="size-10 rounded-full border border-coffee-100/20 flex items-center justify-center hover:border-coffee-accent hover:text-coffee-accent transition-colors cursor-pointer">
                <MapPin className="size-5" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.3em] mb-10 text-coffee-accent">Location</h4>
            <p className="text-xl font-serif mb-2">124 Artisan Avenue</p>
            <p className="text-coffee-100/50 mb-8 text-sm">Brooklyn, NY 11201</p>
            <h4 className="font-bold text-xs uppercase tracking-[0.3em] mb-6 text-coffee-accent">Hours</h4>
            <div className="space-y-2 text-sm text-coffee-100/70">
              <div className="flex justify-between"><span>Mon — Fri</span> <span>07:00 — 19:00</span></div>
              <div className="flex justify-between"><span>Sat — Sun</span> <span>08:00 — 20:00</span></div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.3em] mb-10 text-coffee-accent">Newsletter</h4>
            <p className="text-sm text-coffee-100/50 mb-6">Join our inner circle for exclusive roasts and events.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-coffee-100/20 py-4 outline-none focus:border-coffee-accent transition-colors text-sm"
              />
              <button className="absolute right-0 bottom-4 text-xs font-bold uppercase tracking-widest text-coffee-accent">Join</button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-coffee-100/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-coffee-100/30">
          <p>© 2026 Aura Coffee Bar. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-coffee-100 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-coffee-100 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function CoffeeWebsite() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeatureSection />
      <MenuSection />
      <GallerySection />
      <Footer />
    </div>
  );
}
