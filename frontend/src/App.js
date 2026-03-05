import "@/App.css";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Sparkles, Phone, MapPin, Mail, Menu, X, PawPrint, Scissors, Apple, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "./components/ui/button";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 }
};

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl"
    >
      <div className="glass-nav rounded-full px-6 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#FF8FAB] rounded-full flex items-center justify-center">
            <PawPrint className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-[#26547C]" style={{ fontFamily: 'Fraunces, serif' }}>
            Purr & Wag
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-[#26547C] hover:text-[#FF8FAB] font-medium transition-colors duration-200" data-testid="nav-services">Services</a>
          <a href="#products" className="text-[#26547C] hover:text-[#FF8FAB] font-medium transition-colors duration-200" data-testid="nav-products">Products</a>
          <a href="#testimonials" className="text-[#26547C] hover:text-[#FF8FAB] font-medium transition-colors duration-200" data-testid="nav-testimonials">Reviews</a>
          <a href="#contact" className="text-[#26547C] hover:text-[#FF8FAB] font-medium transition-colors duration-200" data-testid="nav-contact">Contact</a>
        </div>

        <Button
          data-testid="nav-shop-btn"
          className="hidden md:flex bg-[#FF8FAB] hover:bg-[#FF7AA2] text-white rounded-full px-6 py-2 font-semibold shadow-lg shadow-pink-200 hover:scale-105 active:scale-95 transition-transform duration-200"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Shop Now
        </Button>

        {/* Mobile Menu Toggle */}
        <button
          data-testid="nav-mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#26547C] p-2"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-nav mt-4 rounded-3xl p-6"
        >
          <div className="flex flex-col gap-4">
            <a href="#services" onClick={() => setIsOpen(false)} className="text-[#26547C] hover:text-[#FF8FAB] font-medium py-2">Services</a>
            <a href="#products" onClick={() => setIsOpen(false)} className="text-[#26547C] hover:text-[#FF8FAB] font-medium py-2">Products</a>
            <a href="#testimonials" onClick={() => setIsOpen(false)} className="text-[#26547C] hover:text-[#FF8FAB] font-medium py-2">Reviews</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-[#26547C] hover:text-[#FF8FAB] font-medium py-2">Contact</a>
            <Button
              data-testid="nav-mobile-shop-btn"
              className="bg-[#FF8FAB] hover:bg-[#FF7AA2] text-white rounded-full px-6 py-3 font-semibold w-full mt-2"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Shop Now
            </Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Blob Shapes */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] blob-yellow animate-blob rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-[400px] h-[400px] blob-pink animate-blob rounded-full blur-3xl" style={{ animationDelay: '-4s' }}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-left"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-[#FFD166]/30 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-[#26547C]" />
              <span className="text-sm font-semibold text-[#26547C]">Your Pets Deserve the Best</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold text-[#26547C] leading-[0.9] tracking-tight mb-8"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Where Every
              <span className="block mt-2">
                <span className="text-[#FF8FAB]">Paw</span> Finds
              </span>
              <span className="block mt-2">Its Joy</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-[#26547C]/80 leading-relaxed max-w-xl mb-10"
            >
              Premium pet food, grooming services, and the fluffiest toys — all under one roof. Because your fur babies are family.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Button
                data-testid="hero-explore-btn"
                className="bg-[#FF8FAB] hover:bg-[#FF7AA2] text-white rounded-full px-8 py-6 text-lg font-bold shadow-lg shadow-pink-200 hover:scale-105 active:scale-95 transition-transform duration-200"
              >
                <PawPrint className="w-5 h-5 mr-2" />
                Explore Store
              </Button>
              <Button
                data-testid="hero-services-btn"
                variant="outline"
                className="bg-white border-2 border-[#FF8FAB] text-[#FF8FAB] hover:bg-[#FF8FAB] hover:text-white rounded-full px-8 py-6 text-lg font-bold transition-colors duration-200"
              >
                Our Services
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeInUp} className="flex gap-10 mt-14">
              <div>
                <p className="text-3xl font-bold text-[#26547C]" style={{ fontFamily: 'Fraunces, serif' }}>10K+</p>
                <p className="text-sm text-[#26547C]/70 font-medium">Happy Pets</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#26547C]" style={{ fontFamily: 'Fraunces, serif' }}>500+</p>
                <p className="text-sm text-[#26547C]/70 font-medium">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#26547C]" style={{ fontFamily: 'Fraunces, serif' }}>4.9</p>
                <p className="text-sm text-[#26547C]/70 font-medium">Rating</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#FFD166] rounded-[3rem] animate-blob"></div>
            <img
              src="https://images.unsplash.com/photo-1580597095981-8d21aa8cdfed?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRvZyUyMHBsYXlpbmclMjB3aXRoJTIwY29sb3JmdWwlMjB0b3klMjBzdHVkaW8lMjBzaG90fGVufDB8fHx8MTc3MjY5NDIyNnww&ixlib=rb-4.1.0&q=85"
              alt="Happy dog playing with toy"
              className="relative z-10 w-full h-auto rounded-[3rem] object-cover shadow-2xl animate-float"
            />
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl z-20">
              <div className="flex items-center gap-2">
                <Heart className="w-6 h-6 text-[#FF8FAB] fill-[#FF8FAB]" />
                <span className="font-bold text-[#26547C]">Loved by pets!</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Services Section (Bento Grid)
const ServicesSection = () => {
  const services = [
    {
      icon: <Apple className="w-8 h-8" />,
      title: "Natural Foods",
      description: "Organic, grain-free options for every diet. Premium nutrition for your fur babies.",
      color: "#06D6A0",
      size: "lg"
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      title: "Grooming Spa",
      description: "Full-service grooming with certified professionals.",
      color: "#FF8FAB",
      size: "sm"
    },
    {
      icon: <PawPrint className="w-8 h-8" />,
      title: "Play Area",
      description: "Safe, supervised play zones for socialization.",
      color: "#FFD166",
      size: "sm"
    }
  ];

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[#FF8FAB] font-semibold text-sm uppercase tracking-wider">What We Offer</span>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#26547C] tracking-tight mt-2" style={{ fontFamily: 'Fraunces, serif' }}>
            Services for Your<br />Fur Babies
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Large Card */}
          <motion.div
            variants={fadeInUp}
            className="feature-card md:row-span-2 flex flex-col justify-between"
            data-testid="service-card-natural-foods"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ backgroundColor: `${services[0].color}20` }}>
                <div style={{ color: services[0].color }}>{services[0].icon}</div>
              </div>
              <h3 className="text-2xl md:text-3xl font-medium text-[#26547C] mb-4" style={{ fontFamily: 'Fraunces, serif' }}>
                {services[0].title}
              </h3>
              <p className="text-[#26547C]/70 text-lg leading-relaxed">
                {services[0].description}
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1684882726821-2999db517441?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwxfHxkb2clMjBmb29kJTIwYmFnfGVufDB8fHx8MTc3MjY5NDI0Nnww&ixlib=rb-4.1.0&q=85"
              alt="Premium pet food"
              className="w-full h-48 object-cover rounded-2xl mt-8"
            />
          </motion.div>

          {/* Small Cards */}
          {services.slice(1).map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="feature-card"
              data-testid={`service-card-${service.title.toLowerCase().replace(' ', '-')}`}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: `${service.color}20` }}>
                <div style={{ color: service.color }}>{service.icon}</div>
              </div>
              <h3 className="text-xl md:text-2xl font-medium text-[#26547C] mb-3" style={{ fontFamily: 'Fraunces, serif' }}>
                {service.title}
              </h3>
              <p className="text-[#26547C]/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Products Section
const ProductsSection = () => {
  const products = [
    {
      name: "Organic Dog Food",
      price: "$45.99",
      image: "https://images.unsplash.com/photo-1684882726821-2999db517441?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwxfHxkb2clMjBmb29kJTIwYmFnfGVufDB8fHx8MTc3MjY5NDI0Nnww&ixlib=rb-4.1.0&q=85",
      tag: "Best Seller"
    },
    {
      name: "Cat Play Tower",
      price: "$89.99",
      image: "https://images.unsplash.com/photo-1768042230927-a3dbc38bbc86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxjYXQlMjBwbGF5aW5nJTIwd2l0aCUyMHRveXxlbnwwfHx8fDE3NzI2OTQyNDh8MA&ixlib=rb-4.1.0&q=85",
      tag: "New"
    },
    {
      name: "Premium Pet Bowl",
      price: "$24.99",
      image: "https://images.unsplash.com/photo-1714068691256-cd3d65f97795?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHxkb2clMjBmb29kJTIwYmFnfGVufDB8fHx8MTc3MjY5NDI0Nnww&ixlib=rb-4.1.0&q=85",
      tag: null
    }
  ];

  return (
    <section id="products" className="py-24 px-6 bg-[#F4F1EA]/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <span className="text-[#FF8FAB] font-semibold text-sm uppercase tracking-wider">Featured Products</span>
            <h2 className="text-4xl md:text-5xl font-semibold text-[#26547C] tracking-tight mt-2" style={{ fontFamily: 'Fraunces, serif' }}>
              Paw-picked for You
            </h2>
          </div>
          <Button
            data-testid="products-view-all-btn"
            variant="outline"
            className="mt-6 md:mt-0 border-2 border-[#26547C] text-[#26547C] hover:bg-[#26547C] hover:text-white rounded-full px-6 py-2 font-semibold transition-colors duration-200"
          >
            View All Products
          </Button>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="product-card group cursor-pointer"
              data-testid={`product-card-${index}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-[#FFD166] text-[#26547C] text-xs font-bold px-3 py-1 rounded-full">
                    {product.tag}
                  </span>
                )}
                <button
                  data-testid={`product-add-btn-${index}`}
                  className="absolute bottom-4 right-4 w-12 h-12 bg-[#FF8FAB] text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#FF7AA2]"
                >
                  <ShoppingBag className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-medium text-[#26547C] mb-2" style={{ fontFamily: 'Fraunces, serif' }}>
                  {product.name}
                </h3>
                <p className="text-2xl font-bold text-[#FF8FAB]">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Testimonials Section (Marquee)
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah M.",
      pet: "Dog Mom",
      text: "My golden retriever has never been happier! The organic food selection is amazing, and the grooming service is top-notch.",
      image: "https://images.unsplash.com/photo-1634416272769-4f578d3e8357?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHx3b21hbiUyMGh1Z2dpbmclMjBkb2clMjBvdXRkb29yc3xlbnwwfHx8fDE3NzI2OTQyNDh8MA&ixlib=rb-4.1.0&q=85",
      rating: 5
    },
    {
      name: "Mike T.",
      pet: "Cat Dad",
      text: "Finally found a place that understands cats! The play tower I got here is my cat's favorite spot in the whole house.",
      image: "https://images.unsplash.com/photo-1659741366451-f418e7eceaba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwyfHxtYW4lMjBob2xkaW5nJTIwY2F0JTIwaW5kb29yc3xlbnwwfHx8fDE3NzI2OTQyNDl8MA&ixlib=rb-4.1.0&q=85",
      rating: 5
    },
    {
      name: "Emily R.",
      pet: "Multi-pet Family",
      text: "With three dogs and two cats, finding quality products for everyone used to be a nightmare. Not anymore!",
      image: "https://images.unsplash.com/photo-1634416272769-4f578d3e8357?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHx3b21hbiUyMGh1Z2dpbmclMjBkb2clMjBvdXRkb29yc3xlbnwwfHx8fDE3NzI2OTQyNDh8MA&ixlib=rb-4.1.0&q=85",
      rating: 5
    },
    {
      name: "James K.",
      pet: "Puppy Parent",
      text: "The staff helped me pick the perfect starter kit for my new puppy. They really care about the animals!",
      image: "https://images.unsplash.com/photo-1659741366451-f418e7eceaba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwyfHxtYW4lMjBob2xkaW5nJTIwY2F0JTIwaW5kb29yc3xlbnwwfHx8fDE3NzI2OTQyNDl8MA&ixlib=rb-4.1.0&q=85",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#FF8FAB] font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#26547C] tracking-tight mt-2" style={{ fontFamily: 'Fraunces, serif' }}>
            What Pet Parents Say
          </h2>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex animate-marquee gap-6">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card flex-shrink-0"
              data-testid={`testimonial-card-${index}`}
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-[#26547C]">{testimonial.name}</h4>
                  <p className="text-sm text-[#26547C]/60">{testimonial.pet}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#FFD166] fill-[#FFD166]" />
                ))}
              </div>
              <p className="text-[#26547C]/80 leading-relaxed">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-[#FF8FAB] to-[#FFD166] rounded-[3rem] p-12 md:p-16 relative overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight mb-6" style={{ fontFamily: 'Fraunces, serif' }}>
                Visit Our Store
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                Come say hello! Our friendly staff and furry greeters are waiting to meet you and your pets.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">123 Pet Paradise Lane</p>
                    <p className="text-white/80">Furrytown, FT 12345</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">(555) PAW-LOVE</p>
                    <p className="text-white/80">Mon-Sat: 9am-7pm</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">hello@purrandwag.com</p>
                    <p className="text-white/80">We reply within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold text-[#26547C] mb-6" style={{ fontFamily: 'Fraunces, serif' }}>
                Send us a Message
              </h3>
              <form className="space-y-4">
                <input
                  data-testid="contact-name-input"
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-4 rounded-2xl bg-[#F4F1EA] border-none outline-none focus:ring-2 focus:ring-[#FF8FAB] text-[#26547C] placeholder:text-[#26547C]/50 transition-all duration-200"
                />
                <input
                  data-testid="contact-email-input"
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-5 py-4 rounded-2xl bg-[#F4F1EA] border-none outline-none focus:ring-2 focus:ring-[#FF8FAB] text-[#26547C] placeholder:text-[#26547C]/50 transition-all duration-200"
                />
                <textarea
                  data-testid="contact-message-input"
                  placeholder="Tell us about your pet..."
                  rows={4}
                  className="w-full px-5 py-4 rounded-2xl bg-[#F4F1EA] border-none outline-none focus:ring-2 focus:ring-[#FF8FAB] text-[#26547C] placeholder:text-[#26547C]/50 resize-none transition-all duration-200"
                ></textarea>
                <Button
                  data-testid="contact-submit-btn"
                  type="submit"
                  className="w-full bg-[#FF8FAB] hover:bg-[#FF7AA2] text-white rounded-full py-6 text-lg font-bold shadow-lg shadow-pink-200 hover:scale-105 active:scale-95 transition-transform duration-200"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="footer-curve text-white pt-16 pb-8 mt-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#FF8FAB] rounded-full flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-2xl" style={{ fontFamily: 'Fraunces, serif' }}>
                Purr & Wag
              </span>
            </div>
            <p className="text-white/70 leading-relaxed max-w-sm">
              Where every paw finds its joy. Premium products and services for your beloved fur babies.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-white/70 hover:text-[#FF8FAB] transition-colors duration-200">Services</a></li>
              <li><a href="#products" className="text-white/70 hover:text-[#FF8FAB] transition-colors duration-200">Products</a></li>
              <li><a href="#testimonials" className="text-white/70 hover:text-[#FF8FAB] transition-colors duration-200">Reviews</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-[#FF8FAB] transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Hours</h4>
            <ul className="space-y-3 text-white/70">
              <li>Mon - Fri: 9am - 7pm</li>
              <li>Saturday: 10am - 6pm</li>
              <li>Sunday: 11am - 5pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2025 Purr & Wag. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-white/60 text-sm">Made with</span>
            <Heart className="w-4 h-4 text-[#FF8FAB] fill-[#FF8FAB]" />
            <span className="text-white/60 text-sm">for pets</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="App min-h-screen bg-[#FFFBF5]">
      {/* Noise overlay */}
      <div className="noise-overlay"></div>

      {/* Main Content */}
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProductsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
