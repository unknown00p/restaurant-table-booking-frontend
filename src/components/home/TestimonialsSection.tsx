import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  image: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "TableTaste made finding and booking a restaurant for our anniversary so simple. The detailed descriptions and reviews helped us choose the perfect spot.",
    author: "Emily Johnson",
    role: "Food Blogger",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
    rating: 5
  },
  {
    id: 2,
    quote: "As a frequent business traveler, I rely on TableTaste to find quality restaurants in new cities. The interface is intuitive and the booking process is quick.",
    author: "David Chen",
    role: "Marketing Executive",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
    rating: 5
  },
  {
    id: 3,
    quote: "I love the variety of restaurants available on TableTaste. It's helped me discover hidden gems in my own city that I wouldn't have found otherwise.",
    author: "Sophia Rodriguez",
    role: "Local Foodie",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
    rating: 4
  }
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Function to handle automatic sliding
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        setActiveIndex((current) => (current + 1) % testimonials.length);
      }, 6000); // Increased to 6s for better readability
    }
  }, [isPaused]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  // Manual navigation handlers
  const handleManualControl = (direction: 'next' | 'prev') => {
    if (timerRef.current) clearInterval(timerRef.current); // Stop auto-play immediately on interaction
    
    if (direction === 'next') {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    } else {
      setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
    }
    
    // Restart timer after a short delay so the user isn't rushed
    setTimeout(startTimer, 1000); 
  };

  const currentTestimonial = testimonials[activeIndex];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4">
            Dining Experiences
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Join thousands of food lovers who book their tables with us.
          </p>
        </div>

        {/* Main Carousel Area */}
        <div 
          className="max-w-5xl mx-auto relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          role="region"
          aria-label="User testimonials"
        >
          {/* Large Navigation Buttons (Desktop) */}
          <button
            onClick={() => handleManualControl('prev')}
            className="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white dark:bg-slate-800 shadow-lg text-slate-600 dark:text-slate-300 hover:text-purple-600 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={() => handleManualControl('next')}
            className="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white dark:bg-slate-800 shadow-lg text-slate-600 dark:text-slate-300 hover:text-purple-600 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>

          {/* Card Container */}
          <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden min-h-[400px] flex items-center">
            
            {/* Decorative Quote Mark */}
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Quote size={120} className="fill-purple-600 text-purple-600 dark:fill-purple-400 dark:text-purple-400 transform rotate-12" />
            </div>

            {/* Animated Content Wrapper */}
            <div 
              key={activeIndex} 
              className="w-full p-8 md:p-14 animate-in fade-in slide-in-from-right-4 duration-500 ease-out"
            >
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                
                {/* Image Section */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="absolute inset-0 bg-purple-600 rounded-full blur-lg opacity-20 animate-pulse"></div>
                    <img 
                      src={currentTestimonial.image} 
                      alt={currentTestimonial.author} 
                      className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white dark:border-slate-700 shadow-md"
                    />
                  </div>
                </div>

                {/* Text Section */}
                <div className="flex-1 text-center md:text-left z-10">
                  {/* Star Rating */}
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={18} 
                        className={i < currentTestimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 dark:text-gray-600"} 
                      />
                    ))}
                  </div>

                  <blockquote className="text-xl md:text-2xl font-medium text-slate-900 dark:text-white mb-6 leading-relaxed">
                    "{currentTestimonial.quote}"
                  </blockquote>

                  <div>
                    <cite className="not-italic font-bold text-lg text-slate-900 dark:text-purple-50 block">
                      {currentTestimonial.author}
                    </cite>
                    <span className="text-purple-600 dark:text-purple-400 font-medium text-sm">
                      {currentTestimonial.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Controls (Inside Card) */}
            <div className="absolute bottom-4 right-4 md:hidden flex gap-2">
              <button 
                onClick={() => handleManualControl('prev')}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => handleManualControl('next')}
                className="p-2 rounded-lg bg-purple-600 text-white shadow-md"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center mt-8 gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (timerRef.current) clearInterval(timerRef.current);
                  setActiveIndex(index);
                  setTimeout(startTimer, 1000);
                }}
                className={`transition-all duration-300 rounded-full h-2 ${
                  index === activeIndex 
                    ? 'w-8 bg-purple-600 dark:bg-purple-400' 
                    : 'w-2 bg-purple-200 dark:bg-purple-800 hover:bg-purple-300 dark:hover:bg-purple-700'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === activeIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;