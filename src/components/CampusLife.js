import React from 'react';

const CampusLife = () => {
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80",
      title: "Modern Classrooms",
      category: "Facilities"
    },
    {
      src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
      title: "Science Laboratory",
      category: "Labs"
    },
    {
      src: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
      title: "Library & Resources",
      category: "Learning"
    },
    {
      src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80",
      title: "Sports Complex",
      category: "Sports"
    },
    {
      src: "https://images.unsplash.com/photo-1503676382389-4809596d5290?w=800&q=80",
      title: "Art & Music",
      category: "Creative Arts"
    },
    {
      src: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80",
      title: "Cultural Events",
      category: "Activities"
    },
    {
      src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
      title: "Computer Labs",
      category: "Technology"
    },
    {
      src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80",
      title: "Campus Green Spaces",
      category: "Environment"
    }
  ];

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20 px-4 md:py-28">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold text-navy md:text-5xl lg:text-6xl">
            Campus Life
          </h2>
          <div className="mx-auto mb-6 h-1 w-24 bg-gold"></div>
          <p className="mx-auto max-w-2xl font-sans text-lg text-gray-600">
            Explore our vibrant campus where learning meets innovation and creativity
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                index === 0 || index === 7 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              {/* Image */}
              <div className="relative h-full min-h-[250px] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                  <span className="mb-2 inline-block rounded-full bg-gold px-3 py-1 font-sans text-xs font-semibold text-navy">
                    {image.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold md:text-2xl">
                    {image.title}
                  </h3>
                </div>

                {/* View Icon */}
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-r from-royal-blue to-navy p-8 md:p-12 shadow-2xl">
            <h3 className="mb-4 font-serif text-3xl font-bold text-white md:text-4xl">
              Experience Our Campus First-Hand
            </h3>
            <p className="mb-8 font-sans text-lg text-gray-200">
              Schedule a personalized campus tour and discover what makes Sree Geethanjali truly special
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="rounded-full bg-gold px-8 py-4 font-sans text-lg font-semibold text-navy transition-all duration-300 hover:bg-warm-gold hover:shadow-xl hover:scale-105">
                Schedule Campus Tour
              </button>
              <button className="rounded-full border-2 border-white bg-white/10 px-8 py-4 font-sans text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-navy hover:shadow-xl hover:scale-105">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusLife;
