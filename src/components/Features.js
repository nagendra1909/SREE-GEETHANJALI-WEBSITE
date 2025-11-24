import React from 'react';

const Features = () => {
  const features = [
    {
      icon: (
        <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "Academic Excellence",
      description: "Comprehensive curriculum aligned with international standards, fostering critical thinking and academic achievement."
    },
    {
      icon: (
        <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Innovative Learning",
      description: "Smart classrooms with cutting-edge technology, interactive learning modules, and digital resources."
    },
    {
      icon: (
        <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Expert Faculty",
      description: "Highly qualified and dedicated teachers committed to nurturing each student's unique potential."
    },
    {
      icon: (
        <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: "World-Class Infrastructure",
      description: "State-of-the-art facilities including science labs, libraries, sports complexes, and activity centers."
    },
    {
      icon: (
        <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Holistic Development",
      description: "Focus on character building, leadership skills, and extracurricular activities for well-rounded growth."
    },
    {
      icon: (
        <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      title: "Global Recognition",
      description: "Internationally accredited programs preparing students for success in global universities and careers."
    }
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-20 px-4 md:py-28">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold text-navy md:text-5xl lg:text-6xl">
            Why Choose Us
          </h2>
          <div className="mx-auto mb-6 h-1 w-24 bg-gold"></div>
          <p className="mx-auto max-w-2xl font-sans text-lg text-gray-600">
            Discover what makes us the preferred choice for quality education
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Decorative Element */}
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold/10 transition-all duration-300 group-hover:scale-150"></div>
              
              {/* Icon */}
              <div className="relative mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-royal-blue to-navy text-gold transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="mb-3 font-serif text-2xl font-bold text-navy">
                {feature.title}
              </h3>
              <p className="font-sans leading-relaxed text-gray-600">
                {feature.description}
              </p>

              {/* Bottom Border */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-gold to-warm-gold transition-all duration-300 group-hover:w-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
