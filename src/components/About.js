import React from 'react';

const About = () => {
  return (
    <section className="bg-white py-20 px-4 md:py-28">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold text-navy md:text-5xl lg:text-6xl">
            About Our Institution
          </h2>
          <div className="mx-auto mb-6 h-1 w-24 bg-gold"></div>
          <p className="mx-auto max-w-2xl font-sans text-lg text-gray-600">
            A legacy of academic excellence and holistic development
          </p>
        </div>

        {/* Content */}
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Left Column - Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80"
                alt="School Building"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-gold p-6 shadow-xl">
              <div className="text-center">
                <p className="font-serif text-4xl font-bold text-navy">25+</p>
                <p className="font-sans text-sm font-semibold text-navy">Years of Excellence</p>
              </div>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="flex flex-col justify-center">
            <p className="mb-6 font-sans text-lg leading-relaxed text-gray-700">
              Established with a vision to provide world-class education, <span className="font-semibold text-royal-blue">Sree Geethanjali Group of Schools</span> has been a beacon of academic excellence and character building for over two decades.
            </p>
            <p className="mb-6 font-sans text-lg leading-relaxed text-gray-700">
              Our institution is committed to nurturing young minds through innovative teaching methodologies, state-of-the-art infrastructure, and a faculty dedicated to shaping future leaders who are confident, compassionate, and capable.
            </p>
            <p className="mb-8 font-sans text-lg leading-relaxed text-gray-700">
              We believe in holistic development that goes beyond textbooks, fostering creativity, critical thinking, and strong moral values that prepare students for success in an ever-evolving world.
            </p>

            {/* Key Highlights */}
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-lg border-l-4 border-gold bg-gray-50 p-4">
                <p className="font-serif text-3xl font-bold text-royal-blue">5000+</p>
                <p className="font-sans text-sm text-gray-600">Happy Students</p>
              </div>
              <div className="rounded-lg border-l-4 border-gold bg-gray-50 p-4">
                <p className="font-serif text-3xl font-bold text-royal-blue">200+</p>
                <p className="font-sans text-sm text-gray-600">Expert Faculty</p>
              </div>
              <div className="rounded-lg border-l-4 border-gold bg-gray-50 p-4">
                <p className="font-serif text-3xl font-bold text-royal-blue">98%</p>
                <p className="font-sans text-sm text-gray-600">Success Rate</p>
              </div>
              <div className="rounded-lg border-l-4 border-gold bg-gray-50 p-4">
                <p className="font-serif text-3xl font-bold text-royal-blue">50+</p>
                <p className="font-sans text-sm text-gray-600">Awards & Honors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
