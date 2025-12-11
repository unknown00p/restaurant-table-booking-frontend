import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "TableTaste made finding and booking a restaurant for our anniversary so simple. The detailed descriptions and reviews helped us choose the perfect spot.",
    author: "Emily Johnson",
    role: "Food Blogger",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg"
  },
  {
    id: 2,
    quote: "As a frequent business traveler, I rely on TableTaste to find quality restaurants in new cities. The interface is intuitive and the booking process is quick and hassle-free.",
    author: "David Chen",
    role: "Marketing Executive",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
  },
  {
    id: 3,
    quote: "I love the variety of restaurants available on TableTaste. It's helped me discover hidden gems in my own city that I wouldn't have found otherwise.",
    author: "Sophia Rodriguez",
    role: "Local Foodie",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg"
  }
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-secondary-900 dark:to-secondary-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-secondary-900 dark:text-white mb-4">
            What Our Users Say
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            Hear from food enthusiasts who have found their perfect dining experiences through TableTaste.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-8 md:p-12">
            <div className="absolute -top-6 left-10 text-primary-500 dark:text-primary-400">
              <Quote size={48} className="fill-primary-100 dark:fill-primary-900/30" />
            </div>
            
            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className={`transition-opacity duration-500 ${
                    index === activeIndex ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}
                >
                  <blockquote className="text-lg md:text-xl italic text-secondary-700 dark:text-secondary-300 mb-8">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author} 
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <p className="font-medium text-secondary-900 dark:text-white">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    index === activeIndex 
                      ? 'bg-primary-600 dark:bg-primary-400' 
                      : 'bg-secondary-300 dark:bg-secondary-600'
                  }`}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;