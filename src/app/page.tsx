'use client';

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showNavigation, setShowNavigation] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.section-fade-in');
    elements.forEach((el) => observer.observe(el));

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowNavigation(scrollY > 100);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navigation Header */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${showNavigation ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="bg-charcoal/95 backdrop-blur-md border-b border-gold-accent/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center">
                <h1 className="font-serif text-xl text-white">Serenity Cove</h1>
                <span className="text-gold-accent text-xs ml-2 tracking-[0.2em] uppercase">Resort</span>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                <button onClick={() => scrollToSection('discover')} className="text-sand-light/80 hover:text-gold-accent transition-colors text-sm tracking-wide">
                  About
                </button>
                <button onClick={() => scrollToSection('amenities')} className="text-sand-light/80 hover:text-gold-accent transition-colors text-sm tracking-wide">
                  Amenities
                </button>
                <button onClick={() => scrollToSection('rooms')} className="text-sand-light/80 hover:text-gold-accent transition-colors text-sm tracking-wide">
                  Suites
                </button>
                <button onClick={() => scrollToSection('experiences')} className="text-sand-light/80 hover:text-gold-accent transition-colors text-sm tracking-wide">
                  Experiences
                </button>
                <button onClick={() => scrollToSection('location')} className="text-sand-light/80 hover:text-gold-accent transition-colors text-sm tracking-wide">
                  Location
                </button>
              </div>

              {/* Contact Button */}
              <div className="hidden md:block">
                <button
                  onClick={() => scrollToSection('location')}
                  className="bg-gold-accent hover:bg-gold-light text-deep-ocean px-6 py-2 text-sm font-medium transition-colors"
                >
                  Contact
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
              >
                <span className={`w-6 h-0.5 bg-sand-light transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`w-6 h-0.5 bg-sand-light transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-6 h-0.5 bg-sand-light transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="bg-deep-ocean/95 border-t border-gold-accent/20">
              <div className="px-6 py-4 space-y-4">
                <button onClick={() => scrollToSection('discover')} className="block w-full text-left text-sand-light/80 hover:text-gold-accent transition-colors py-2">
                  About Resort
                </button>
                <button onClick={() => scrollToSection('amenities')} className="block w-full text-left text-sand-light/80 hover:text-gold-accent transition-colors py-2">
                  Amenities
                </button>
                <button onClick={() => scrollToSection('rooms')} className="block w-full text-left text-sand-light/80 hover:text-gold-accent transition-colors py-2">
                  Luxury Suites
                </button>
                <button onClick={() => scrollToSection('experiences')} className="block w-full text-left text-sand-light/80 hover:text-gold-accent transition-colors py-2">
                  Experiences
                </button>
                <button onClick={() => scrollToSection('location')} className="block w-full text-left text-sand-light/80 hover:text-gold-accent transition-colors py-2">
                  Location & Contact
                </button>
                <div className="pt-4 border-t border-gold-accent/20">
                  <button
                    onClick={() => scrollToSection('location')}
                    className="w-full bg-gold-accent hover:bg-gold-light text-deep-ocean px-6 py-3 font-medium transition-colors"
                  >
                    Make Reservation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* Hero Section - Asymmetrical Design */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Images - Split Layout */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            <div
              className="absolute inset-0 hero-parallax"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2049&q=80')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

            {/* Floating geometric shapes */}
            <div
              className="absolute w-96 h-96 border border-gold-accent/20 rounded-full"
              style={{
                top: '20%',
                right: '10%',
                transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
              }}
            />
            <div
              className="absolute w-64 h-64 bg-gold-accent/10 rounded-full blur-xl"
              style={{
                bottom: '30%',
                left: '70%',
                transform: `translate(${mousePosition.x * -0.01}px, ${mousePosition.y * -0.01}px)`
              }}
            />
          </div>
        </div>

        {/* Content - Asymmetrical Layout */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-center min-h-screen">
            {/* Left Content */}
            <div className="lg:col-span-7 lg:col-start-1 pt-20 lg:pt-0">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-px bg-gold-accent"></div>
                    <span className="text-gold-light text-sm tracking-[0.2em] uppercase">Luxury Redefined</span>
                  </div>
                  <h1 className="font-serif text-6xl md:text-7xl xl:text-8xl font-light leading-none text-white mb-6">
                    Serenity<br />
                    <span className="text-gold-light italic">Cove</span><br />
                    Resort
                  </h1>
                </div>

                <div className="max-w-md">
                  <p className="text-xl text-sand-light/90 leading-relaxed mb-8 font-light">
                    An intimate sanctuary where oceanic grandeur meets
                    <em className="text-gold-light"> unparalleled sophistication</em>
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => scrollToSection('discover')}
                      className="group relative overflow-hidden bg-transparent border-2 border-gold-accent text-gold-accent px-8 py-4 transition-all duration-500 hover:text-deep-ocean"
                    >
                      <span className="absolute inset-0 bg-gold-accent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></span>
                      <span className="relative font-medium tracking-wide">Discover Excellence</span>
                    </button>
                    <button
                      onClick={() => scrollToSection('rooms')}
                      className="text-white border-b-2 border-transparent hover:border-gold-light transition-all duration-300 px-8 py-4 font-medium tracking-wide"
                    >
                      View Suites
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Stats */}
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-6">
                <div className="text-center border-b border-white/10 pb-6">
                  <div className="text-4xl font-serif text-gold-light mb-2">2024</div>
                  <div className="text-sand-light text-sm tracking-wide">EST. EXCELLENCE</div>
                </div>
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-serif text-white mb-1">24</div>
                    <div className="text-xs text-sand-light tracking-wide">LUXURY SUITES</div>
                  </div>
                  <div>
                    <div className="text-2xl font-serif text-white mb-1">∞</div>
                    <div className="text-xs text-sand-light tracking-wide">OCEAN VIEWS</div>
                  </div>
                  <div>
                    <div className="text-2xl font-serif text-white mb-1">5★</div>
                    <div className="text-xs text-sand-light tracking-wide">MICHELIN DINING</div>
                  </div>
                  <div>
                    <div className="text-2xl font-serif text-white mb-1">24/7</div>
                    <div className="text-xs text-sand-light tracking-wide">CONCIERGE</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
            <div className="w-px h-16 bg-gradient-to-b from-white/60 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Discover Section - Asymmetrical Layout */}
      <section
        id="discover"
        className={`relative py-32 section-fade-in ${isVisible.discover ? 'visible' : ''}`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-sand-light via-soft-white to-sand-warm"></div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Left Image */}
            <div className="lg:col-span-5 lg:col-start-1">
              <div className="relative">
                <div className="aspect-[4/5] relative overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Luxury Resort Interior"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Floating accent */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gold-accent/20 rounded-full blur-2xl"></div>
                <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-gold-accent/30 rounded-full"></div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-gold-accent text-sm tracking-[0.3em] uppercase font-medium">Discover</span>
                    <div className="w-12 h-px bg-gold-accent/50"></div>
                  </div>
                  <h2 className="font-serif text-5xl lg:text-6xl leading-tight text-deep-ocean mb-6">
                    Where Stories
                    <br />
                    <em className="text-gold-accent">Begin</em>
                  </h2>
                </div>

                <div className="space-y-6 text-charcoal">
                  <p className="text-xl leading-relaxed">
                    Nestled where <strong className="text-deep-ocean">azure waters embrace golden shores</strong>,
                    Serenity Cove transcends the conventional resort experience.
                  </p>
                  <p className="text-lg leading-relaxed text-charcoal/80">
                    Each moment is meticulously crafted to awaken your senses — from the whisper of ocean
                    breezes across your private terrace to the symphony of waves that lull you into serenity.
                  </p>
                </div>

                {/* Stats inline */}
                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gold-accent/20">
                  <div className="text-center">
                    <div className="text-3xl font-serif text-deep-ocean mb-2">50m</div>
                    <div className="text-xs text-charcoal/70 tracking-wide uppercase">To Private Beach</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-serif text-deep-ocean mb-2">∞</div>
                    <div className="text-xs text-charcoal/70 tracking-wide uppercase">Pool Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-serif text-deep-ocean mb-2">24h</div>
                    <div className="text-xs text-charcoal/70 tracking-wide uppercase">Butler Service</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-2 h-2 bg-gold-accent rounded-full opacity-60"></div>
        <div className="absolute bottom-32 left-20 w-1 h-1 bg-gold-accent rounded-full opacity-40"></div>
      </section>

      {/* Amenities Section - Sophisticated Layout */}
      <section
        id="amenities"
        className={`relative py-32 section-fade-in ${isVisible.amenities ? 'visible' : ''}`}
      >
        {/* Sophisticated Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-deep-ocean to-charcoal"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-navy-blue/20 to-transparent"></div>

        {/* Subtle Decorative Elements */}
        <div className="absolute top-32 left-16 w-24 h-24 bg-gold-accent/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-32 right-16 w-32 h-32 bg-gold-light/5 rounded-full blur-2xl"></div>

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="w-16 h-px bg-gold-accent"></div>
              <span className="text-gold-light text-sm tracking-[0.3em] uppercase font-medium">Amenities</span>
              <div className="w-16 h-px bg-gold-accent"></div>
            </div>
            <h2 className="font-serif text-5xl lg:text-6xl text-white mb-6">
              Curated for
              <br />
              <em className="text-gold-accent">Perfection</em>
            </h2>
            <p className="text-sand-light/80 text-xl max-w-3xl mx-auto leading-relaxed">
              Every detail orchestrated to exceed expectations, every amenity designed to inspire wonder.
            </p>
          </div>

          {/* Amenities Grid - Clean & Balanced */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Spa */}
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-gold-accent/30 transition-all duration-500 hover-lift">
              <div className="w-16 h-16 bg-gold-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-white mb-4">Serenity Spa</h3>
              <p className="text-sand-light/80 leading-relaxed mb-4">
                Holistic wellness sanctuary featuring ocean-inspired treatments and ancient healing traditions.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-accent text-sm font-medium tracking-wide">6AM - 10PM</span>
                <div className="w-6 h-6 border border-gold-accent/30 rounded-full flex items-center justify-center">
                  <span className="text-gold-accent text-xs">→</span>
                </div>
              </div>
            </div>

            {/* Pool */}
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-gold-accent/30 transition-all duration-500 hover-lift">
              <div className="w-16 h-16 bg-gold-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v8m4-4H8"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-white mb-4">Infinity Pool</h3>
              <p className="text-sand-light/80 leading-relaxed mb-4">
                Temperature-controlled sanctuary where water seamlessly merges with the horizon&apos;s embrace.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-accent text-sm font-medium tracking-wide">Adults Only</span>
                <div className="w-6 h-6 border border-gold-accent/30 rounded-full flex items-center justify-center">
                  <span className="text-gold-accent text-xs">→</span>
                </div>
              </div>
            </div>

            {/* Restaurant */}
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-gold-accent/30 transition-all duration-500 hover-lift">
              <div className="w-16 h-16 bg-gold-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-white mb-4">Azure Restaurant</h3>
              <p className="text-sand-light/80 leading-relaxed mb-4">
                Michelin-starred culinary artistry showcasing local ingredients with international sophistication.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-accent text-sm font-medium tracking-wide">Chef&apos;s Table</span>
                <div className="w-6 h-6 border border-gold-accent/30 rounded-full flex items-center justify-center">
                  <span className="text-gold-accent text-xs">→</span>
                </div>
              </div>
            </div>

            {/* Wellness */}
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-gold-accent/30 transition-all duration-500 hover-lift">
              <div className="w-16 h-16 bg-gold-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-white mb-4">Wellness Center</h3>
              <p className="text-sand-light/80 leading-relaxed mb-4">
                State-of-the-art fitness sanctuary with panoramic ocean vistas and personal training.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-accent text-sm font-medium tracking-wide">24/7 Access</span>
                <div className="w-6 h-6 border border-gold-accent/30 rounded-full flex items-center justify-center">
                  <span className="text-gold-accent text-xs">→</span>
                </div>
              </div>
            </div>

            {/* Ocean Terraces */}
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-gold-accent/30 transition-all duration-500 hover-lift">
              <div className="w-16 h-16 bg-gold-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-white mb-4">Ocean Terraces</h3>
              <p className="text-sand-light/80 leading-relaxed mb-4">
                Private viewing decks positioned to capture nature&apos;s most spectacular ocean performances.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-accent text-sm font-medium tracking-wide">Sunrise Yoga</span>
                <div className="w-6 h-6 border border-gold-accent/30 rounded-full flex items-center justify-center">
                  <span className="text-gold-accent text-xs">→</span>
                </div>
              </div>
            </div>

            {/* Butler Service */}
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-gold-accent/30 transition-all duration-500 hover-lift">
              <div className="w-16 h-16 bg-gold-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-white mb-4">Butler Service</h3>
              <p className="text-sand-light/80 leading-relaxed mb-4">
                Anticipatory service that fulfills desires before they&apos;re spoken, crafting seamless experiences.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-accent text-sm font-medium tracking-wide">24/7 Concierge</span>
                <div className="w-6 h-6 border border-gold-accent/30 rounded-full flex items-center justify-center">
                  <span className="text-gold-accent text-xs">→</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <p className="text-sand-light/60 mb-8">
              All amenities included with every suite reservation
            </p>
            <button className="group relative overflow-hidden border-2 border-gold-accent text-gold-accent px-10 py-4 rounded-full transition-all duration-500 hover:bg-gold-accent hover:text-deep-ocean">
              <span className="relative font-medium tracking-wide">Explore All Amenities</span>
            </button>
          </div>
        </div>
      </section>

      {/* Suites Gallery - Artistic Layout */}
      <section
        id="rooms"
        className={`relative py-32 section-fade-in ${isVisible.rooms ? 'visible' : ''}`}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-soft-white via-sand-light to-soft-white"></div>

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="max-w-3xl mb-20">
            <div className="flex items-center space-x-4 mb-8">
              <span className="text-gold-accent text-sm tracking-[0.3em] uppercase font-medium">Suites</span>
              <div className="w-12 h-px bg-gold-accent/50"></div>
            </div>
            <h2 className="font-serif text-5xl lg:text-7xl leading-tight text-deep-ocean mb-6">
              Sanctuaries of
              <br />
              <em className="text-gold-accent">Sophistication</em>
            </h2>
            <p className="text-xl text-charcoal/80 leading-relaxed">
              Each suite is a masterpiece of design, where comfort transcends into art and every detail whispers elegance.
            </p>
          </div>

          {/* Artistic Grid Layout */}
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Ocean Villa - Large Feature */}
            <div className="lg:col-span-8 group">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-white shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Ocean Villa"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-10">
                  <div className="flex items-end justify-between">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <span className="text-gold-light text-sm tracking-[0.2em] uppercase">Premium Suite</span>
                        <h3 className="font-serif text-4xl text-white">Ocean Villa</h3>
                      </div>
                      <p className="text-sand-light/90 max-w-md leading-relaxed">
                        180° panoramic ocean views, private infinity pool, and exclusive beach access for the ultimate in luxury living.
                      </p>
                      <div className="flex items-center space-x-6 text-sm text-gold-light">
                        <span>120 m²</span>
                        <span>•</span>
                        <span>Private Pool</span>
                        <span>•</span>
                        <span>Beach Access</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white/60 text-sm mb-1">Starting from</div>
                      <div className="font-serif text-3xl text-gold-light">$2,500</div>
                      <div className="text-white/60 text-sm">per night</div>
                    </div>
                  </div>
                </div>

                {/* Floating number */}
                <div className="absolute top-8 right-8 w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <span className="font-serif text-white text-xl">01</span>
                </div>
              </div>
            </div>

            {/* Garden Suite - Medium */}
            <div className="lg:col-span-4 group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Garden Suite"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="space-y-3">
                    <span className="text-gold-light text-xs tracking-[0.2em] uppercase">Garden View</span>
                    <h3 className="font-serif text-2xl text-white">Garden Suite</h3>
                    <p className="text-sand-light/80 text-sm leading-relaxed">
                      Tranquil gardens, private terrace, elegant interiors.
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-gold-light text-sm">85 m²</span>
                      <div className="text-right">
                        <div className="font-serif text-xl text-gold-light">$850</div>
                        <div className="text-white/60 text-xs">per night</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <span className="font-serif text-white text-sm">02</span>
                </div>
              </div>
            </div>

            {/* Presidential Suite - Medium Wide */}
            <div className="lg:col-span-7 group">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-white shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Presidential Suite"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40"></div>

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-end justify-between">
                    <div className="space-y-3">
                      <span className="text-gold-light text-xs tracking-[0.2em] uppercase">Ultimate Luxury</span>
                      <h3 className="font-serif text-3xl text-white">Presidential Suite</h3>
                      <p className="text-sand-light/80 max-w-sm leading-relaxed">
                        The pinnacle of luxury with butler service, private chef, and unmatched amenities.
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gold-light">
                        <span>200 m²</span>
                        <span>•</span>
                        <span>Butler</span>
                        <span>•</span>
                        <span>Private Chef</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-serif text-3xl text-gold-light">$4,200</div>
                      <div className="text-white/60 text-sm">per night</div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <span className="font-serif text-white text-sm">03</span>
                </div>
              </div>
            </div>

            {/* Ocean Terrace - Small */}
            <div className="lg:col-span-5 group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Ocean Terrace Suite"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="space-y-3">
                    <span className="text-gold-light text-xs tracking-[0.2em] uppercase">Ocean Front</span>
                    <h3 className="font-serif text-xl text-white">Terrace Suite</h3>
                    <p className="text-sand-light/80 text-sm leading-relaxed">
                      Expansive terrace overlooking infinite ocean horizons.
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-gold-light text-sm">95 m²</span>
                      <div className="text-right">
                        <div className="font-serif text-xl text-gold-light">$1,200</div>
                        <div className="text-white/60 text-xs">per night</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <span className="font-serif text-white text-sm">04</span>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-20">
            <p className="text-charcoal/60 mb-8">All suites include complimentary breakfast, spa access, and concierge service</p>
            <button className="group relative overflow-hidden bg-deep-ocean text-white px-10 py-4 transition-all duration-500 hover:bg-gold-accent">
              <span className="relative font-medium tracking-wide">View All Suites</span>
            </button>
          </div>
        </div>
      </section>

      {/* Experiences - Vertical Narrative */}
      <section
        id="experiences"
        className={`relative py-32 section-fade-in ${isVisible.experiences ? 'visible' : ''}`}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-sand-light to-soft-white"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="w-16 h-px bg-gold-accent"></div>
              <span className="text-gold-accent text-sm tracking-[0.3em] uppercase">Experiences</span>
              <div className="w-16 h-px bg-gold-accent"></div>
            </div>
            <h2 className="font-serif text-5xl lg:text-6xl text-deep-ocean mb-6">
              Moments That
              <br />
              <em className="text-gold-accent">Matter</em>
            </h2>
          </div>

          {/* Vertical Experience Flow */}
          <div className="space-y-24">
            {/* Sunrise Yoga */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-gold-accent font-serif text-4xl">01</span>
                    <div className="w-12 h-px bg-gold-accent/50"></div>
                  </div>
                  <h3 className="font-serif text-4xl text-deep-ocean">Sunrise Meditation</h3>
                  <p className="text-xl text-charcoal/80 leading-relaxed">
                    Begin each day with intention as dawn breaks over infinite waters.
                    Our master instructors guide you through transformative practices
                    that awaken both body and spirit.
                  </p>
                  <div className="text-gold-accent text-sm tracking-wide">Daily • 6:00 AM • Complimentary</div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Sunrise Meditation"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Private Beach */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Private Beach"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-gold-accent font-serif text-4xl">02</span>
                    <div className="w-12 h-px bg-gold-accent/50"></div>
                  </div>
                  <h3 className="font-serif text-4xl text-deep-ocean">Private Sanctuary</h3>
                  <p className="text-xl text-charcoal/80 leading-relaxed">
                    Your exclusive stretch of pristine coastline awaits.
                    White sand cabanas, crystal waters, and dedicated service
                    create your personal paradise away from the world.
                  </p>
                  <div className="text-gold-accent text-sm tracking-wide">24/7 Access • Butler Service • Private Dining</div>
                </div>
              </div>
            </div>

            {/* Wine Experience */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-gold-accent font-serif text-4xl">03</span>
                    <div className="w-12 h-px bg-gold-accent/50"></div>
                  </div>
                  <h3 className="font-serif text-4xl text-deep-ocean">Cellar Stories</h3>
                  <p className="text-xl text-charcoal/80 leading-relaxed">
                    Journey through our temperature-controlled wine sanctuary.
                    Each bottle tells a story, each vintage holds memories
                    waiting to be discovered with our sommelier&apos;s guidance.
                  </p>
                  <div className="text-gold-accent text-sm tracking-wide">Evening • By Appointment • Exclusive Tastings</div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1510076857177-7470076d4098?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Wine Cellar"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Footer - Comprehensive & Streamlined */}
      <footer id="location" className="relative bg-gradient-to-b from-deep-ocean to-charcoal text-sand-light">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-accent to-transparent"></div>

        <div className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Location Highlight */}
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl lg:text-5xl text-white mb-4">
                Paradise <em className="text-gold-light">Found</em>
              </h2>
              <p className="text-sand-light/80 text-lg max-w-2xl mx-auto">
                Secluded yet accessible, our private peninsula offers pristine beaches and world-class experiences
              </p>
            </div>

            {/* Location Features Grid */}
            <div className="grid md:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <div className="w-3 h-3 bg-gold-accent rounded-full mx-auto mb-3"></div>
                <div className="text-gold-light text-xs tracking-wide mb-2">PRISTINE BEACHES</div>
                <div className="text-sand-light/70 text-sm">Direct coastal access</div>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 bg-gold-accent rounded-full mx-auto mb-3"></div>
                <div className="text-gold-light text-xs tracking-wide mb-2">CULTURAL VILLAGES</div>
                <div className="text-sand-light/70 text-sm">15 min to local culture</div>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 bg-gold-accent rounded-full mx-auto mb-3"></div>
                <div className="text-gold-light text-xs tracking-wide mb-2">INTERNATIONAL AIRPORT</div>
                <div className="text-sand-light/70 text-sm">25 min helicopter transfer</div>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 bg-gold-accent rounded-full mx-auto mb-3"></div>
                <div className="text-gold-light text-xs tracking-wide mb-2">CORAL SANCTUARIES</div>
                <div className="text-sand-light/70 text-sm">World-class diving</div>
              </div>
            </div>

            {/* Main Footer Content */}
            <div className="grid lg:grid-cols-12 gap-12 border-t border-sand-warm/10 pt-16">
              {/* Brand Section */}
              <div className="lg:col-span-4">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl mb-3 text-white">Serenity Cove</h3>
                    <p className="text-gold-light text-sm tracking-[0.2em] uppercase mb-4">Where Luxury Meets Tranquility</p>
                    <p className="text-sand-warm/80 leading-relaxed">
                      An intimate sanctuary where every detail transcends expectations, creating memories that linger long after departure.
                    </p>
                  </div>

                  <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 border border-sand-warm/20 rounded-full flex items-center justify-center hover:border-gold-accent hover:text-gold-accent transition-colors">
                      <span className="sr-only">Facebook</span>
                      <span className="text-xs">f</span>
                    </a>
                    <a href="#" className="w-10 h-10 border border-sand-warm/20 rounded-full flex items-center justify-center hover:border-gold-accent hover:text-gold-accent transition-colors">
                      <span className="sr-only">Instagram</span>
                      <span className="text-xs">@</span>
                    </a>
                    <a href="#" className="w-10 h-10 border border-sand-warm/20 rounded-full flex items-center justify-center hover:border-gold-accent hover:text-gold-accent transition-colors">
                      <span className="sr-only">Twitter</span>
                      <span className="text-xs">t</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="lg:col-span-4">
                <h4 className="font-serif text-xl mb-6 text-white">Contact & Reservations</h4>
                <div className="space-y-4 text-sand-warm/80">
                  <div>
                    <div className="text-gold-light text-xs tracking-wide mb-1">LOCATION</div>
                    <p className="text-sm">123 Serenity Cove Drive<br />Paradise Island, PC 12345</p>
                  </div>
                  <div>
                    <div className="text-gold-light text-xs tracking-wide mb-1">RESERVATIONS</div>
                    <p className="text-sm">+1 (555) 123-4567<br />reservations@serenitycove.com</p>
                  </div>
                  <div>
                    <div className="text-gold-light text-xs tracking-wide mb-1">CONCIERGE</div>
                    <p className="text-sm">concierge@serenitycove.com<br />Available 24/7</p>
                  </div>
                </div>
              </div>

              {/* Quick Navigation */}
              <div className="lg:col-span-4">
                <h4 className="font-serif text-xl mb-6 text-white">Explore</h4>
                <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                  <button onClick={() => scrollToSection('discover')} className="text-sand-warm/80 hover:text-gold-accent transition-colors text-left text-sm">About Resort</button>
                  <button onClick={() => scrollToSection('experiences')} className="text-sand-warm/80 hover:text-gold-accent transition-colors text-left text-sm">Experiences</button>
                  <button onClick={() => scrollToSection('amenities')} className="text-sand-warm/80 hover:text-gold-accent transition-colors text-left text-sm">Amenities</button>
                  <a href="#" className="text-sand-warm/80 hover:text-gold-accent transition-colors text-sm">Gallery</a>
                  <button onClick={() => scrollToSection('rooms')} className="text-sand-warm/80 hover:text-gold-accent transition-colors text-left text-sm">Luxury Suites</button>
                  <a href="#" className="text-sand-warm/80 hover:text-gold-accent transition-colors text-sm">Press</a>
                </div>

                <div className="mt-8">
                  <button className="group relative overflow-hidden border border-gold-accent/50 text-gold-accent px-6 py-3 text-sm transition-all duration-500 hover:bg-gold-accent hover:text-deep-ocean">
                    <span className="relative font-medium tracking-wide">Location Guide</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-sand-warm/10 mt-12 pt-8">
              <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
                <p className="text-sand-warm/60 text-sm">
                  © 2024 Serenity Cove Resort. All rights reserved.
                </p>
                <div className="flex space-x-6 text-sand-warm/60 text-sm">
                  <a href="#" className="hover:text-gold-accent transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-gold-accent transition-colors">Terms</a>
                  <a href="#" className="hover:text-gold-accent transition-colors">Accessibility</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
