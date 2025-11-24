import React from 'react';

const Hero = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-royal-blue/80 to-navy/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-5xl text-center">
          {/* Logo/Badge */}
          <div className="mb-8 animate-fade-in">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-gold bg-white/10 backdrop-blur-sm">
              <span className="font-serif text-4xl font-bold text-gold">SG</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="mb-6 animate-slide-up font-serif text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Sree Geethanjali
            <br />
            <span className="text-gold">Group of Schools</span>
          </h1>

          {/* Sub-headline */}
          <p className="mb-8 animate-slide-up font-sans text-xl font-light text-gray-100 md:text-2xl lg:text-3xl" style={{ animationDelay: '0.2s' }}>
            Nurturing Excellence Through Education
          </p>

          {/* Divider */}
          <div className="mx-auto mb-8 h-1 w-24 animate-slide-up bg-gold" style={{ animationDelay: '0.4s' }}></div>

          {/* Description */}
          <p className="mx-auto mb-10 max-w-2xl animate-slide-up font-sans text-lg text-gray-200" style={{ animationDelay: '0.6s' }}>
            Empowering students with knowledge, character, and skills to excel in a dynamic world
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 animate-slide-up sm:flex-row" style={{ animationDelay: '0.8s' }}>
            <button className="group relative overflow-hidden rounded-full bg-gold px-8 py-4 font-sans text-lg font-semibold text-navy transition-all duration-300 hover:bg-warm-gold hover:shadow-2xl hover:scale-105">
              <span className="relative z-10">Explore Admissions</span>
            </button>
            <button className="rounded-full border-2 border-white bg-white/10 px-8 py-4 font-sans text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-navy hover:shadow-2xl hover:scale-105">
              Virtual Campus Tour
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center">
              <span className="mb-2 text-sm text-white">Scroll to explore</span>
              <svg className="h-6 w-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
