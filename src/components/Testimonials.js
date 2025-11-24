import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Mrs. Priya Sharma",
      role: "Parent of Grade 10 Student",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      text: "Sree Geethanjali has been instrumental in shaping my daughter's academic and personal growth. The dedicated faculty and holistic approach to education have exceeded our expectations.",
      rating: 5
    },
    {
      name: "Mr. Rajesh Kumar",
      role: "Parent of Grade 8 Student",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      text: "The school's commitment to excellence is evident in every aspect. From infrastructure to teaching methodology, everything is world-class. My son has flourished here.",
      rating: 5
    },
    {
      name: "Dr. Anita Reddy",
      role: "Parent of Grade 12 Student",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      text: "The career guidance and university placement support provided by the school helped my daughter secure admission to her dream university. Truly grateful for their dedication.",
      rating: 5
    },
    {
      name: "Mr. Vikram Singh",
      role: "Alumni Parent",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      text: "Both my children graduated from Sree Geethanjali, and they're now successful professionals. The strong foundation and values instilled here have shaped their lives.",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="bg-gradient-to-b from-navy to-royal-blue py-20 px-4 md:py-28">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            What Parents Say
          </h2>
          <div className="mx-auto mb-6 h-1 w-24 bg-gold"></div>
          <p className="mx-auto max-w-2xl font-sans text-lg text-gray-200">
            Hear from our community of satisfied parents and students
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Main Testimonial Card */}
          <div className="overflow-hidden rounded-3xl bg-white p-8 shadow-2xl md:p-12">
            <div className="flex flex-col items-center text-center md:flex-row md:text-left">
              {/* Image */}
              <div className="mb-6 flex-shrink-0 md:mb-0 md:mr-8">
                <div className="relative">
                  <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-gold shadow-xl">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {/* Quote Icon */}
                  <div className="absolute -right-2 -top-2 flex h-12 w-12 items-center justify-center rounded-full bg-gold shadow-lg">
                    <svg className="h-6 w-6 text-navy" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Stars */}
                <div className="mb-4 flex justify-center md:justify-start">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-6 w-6 text-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="mb-6 font-sans text-lg leading-relaxed text-gray-700 italic md:text-xl">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Author Info */}
                <div>
                  <h4 className="font-serif text-xl font-bold text-navy">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="font-sans text-sm text-gray-500">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden h-12 w-12 items-center justify-center rounded-full bg-gold shadow-xl transition-all duration-300 hover:bg-warm-gold hover:scale-110 md:flex"
          >
            <svg className="h-6 w-6 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 hidden h-12 w-12 items-center justify-center rounded-full bg-gold shadow-xl transition-all duration-300 hover:bg-warm-gold hover:scale-110 md:flex"
          >
            <svg className="h-6 w-6 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="mt-8 flex justify-center space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-gold'
                    : 'w-3 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
