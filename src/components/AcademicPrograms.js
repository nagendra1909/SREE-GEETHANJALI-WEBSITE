import React from 'react';

const AcademicPrograms = () => {
  const programs = [
    {
      level: "Pre-Primary",
      grades: "Nursery - UKG",
      description: "A nurturing foundation with play-based learning, fostering curiosity and social skills in a safe environment.",
      image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80",
      highlights: ["Play-Based Learning", "Motor Skills Development", "Creative Arts"]
    },
    {
      level: "Primary School",
      grades: "Grades 1-5",
      description: "Building strong academic fundamentals with interactive learning and character development programs.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
      highlights: ["Core Subjects Mastery", "STEM Introduction", "Life Skills"]
    },
    {
      level: "Middle School",
      grades: "Grades 6-8",
      description: "Expanding horizons with advanced curriculum, critical thinking, and leadership opportunities.",
      image: "https://images.unsplash.com/photo-1522661067900-ab829854a57f?w=600&q=80",
      highlights: ["Advanced Learning", "Project-Based Education", "Leadership Training"]
    },
    {
      level: "High School",
      grades: "Grades 9-10",
      description: "Comprehensive preparation for board examinations with specialized coaching and career guidance.",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
      highlights: ["Board Exam Prep", "Career Counseling", "College Readiness"]
    },
    {
      level: "Senior Secondary",
      grades: "Grades 11-12",
      description: "Stream-specific excellence in Science, Commerce, and Humanities with university placement support.",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&q=80",
      highlights: ["Stream Specialization", "Entrance Exam Coaching", "University Guidance"]
    },
    {
      level: "International Board",
      grades: "CBSE / ICSE / IB",
      description: "Globally recognized curriculum preparing students for international universities and careers.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
      highlights: ["Global Standards", "International Exposure", "World-Class Curriculum"]
    }
  ];

  return (
    <section className="bg-white py-20 px-4 md:py-28">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold text-navy md:text-5xl lg:text-6xl">
            Academic Programs
          </h2>
          <div className="mx-auto mb-6 h-1 w-24 bg-gold"></div>
          <p className="mx-auto max-w-2xl font-sans text-lg text-gray-600">
            Comprehensive educational pathways from nursery to senior secondary
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.level}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 rounded-full bg-gold px-4 py-1">
                  <span className="font-sans text-sm font-bold text-navy">{program.grades}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="mb-3 font-serif text-2xl font-bold text-navy">
                  {program.level}
                </h3>
                <p className="mb-4 font-sans text-gray-600 leading-relaxed">
                  {program.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2">
                  {program.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center">
                      <svg className="mr-2 h-5 w-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="font-sans text-sm text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Learn More Link */}
                <button className="mt-6 font-sans text-sm font-semibold text-royal-blue transition-colors hover:text-gold">
                  Learn More →
                </button>
              </div>

              {/* Decorative Corner */}
              <div className="absolute -right-8 -top-8 h-24 w-24 rotate-45 bg-gold/10 transition-all duration-300 group-hover:scale-150"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademicPrograms;
