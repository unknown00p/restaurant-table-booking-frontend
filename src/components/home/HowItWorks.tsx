import React from 'react';
import { Search, Calendar, Award } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Search size={28} className="text-purple-600 dark:text-purple-300" />,
      title: 'Find Restaurants',
      description:
        'Search by location, cuisine, or availability to discover your ideal dining spot.',
    },
    {
      icon: <Calendar size={28} className="text-purple-600 dark:text-purple-300" />,
      title: 'Make Reservations',
      description:
        'Choose date, time and party size — book instantly and receive confirmation.',
    },
    {
      icon: <Award size={28} className="text-purple-600 dark:text-purple-300" />,
      title: 'Enjoy Your Meal',
      description:
        'Arrive, relax and enjoy a curated dining experience with your table ready.',
    },
  ];

  return (
    <section
      className="py-16 bg-gray-50 dark:bg-slate-900"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-gray-900 dark:text-purple-50 mb-3"
          >
            How It Works
          </h2>
          <p className="text-base text-gray-600 dark:text-purple-200 max-w-2xl mx-auto font-light">
            Book tables fast — find the right spot, reserve your table, and enjoy a memorable meal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <article
              key={index}
              role="listitem"
              aria-roledescription="step"
              className="group bg-slate-300 dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 transition transform hover:-translate-y-2 hover:shadow-lg focus-within:-translate-y-2"
              style={{ transitionDuration: '220ms', transitionTimingFunction: 'ease-out' }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="bg-purple-100 dark:bg-purple-900/50 p-4 rounded-full mb-4 w-16 h-16 flex items-center justify-center">
                  {step.icon}
                </div>
                <h3 className="text-lg font-sans font-semibold text-gray-900 dark:text-purple-50 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-purple-200 font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;



// import React from 'react';
// import { Search, Calendar, Award } from 'lucide-react';

// const HowItWorks: React.FC = () => {
//   const steps = [
//     {
//       icon: <Search size={32} className="text-primary-600 dark:text-primary-400" />,
//       title: 'Find Restaurants',
//       description: 'Search for restaurants by location, cuisine type, or availability to discover your perfect dining spot.',
//     },
//     {
//       icon: <Calendar size={32} className="text-primary-600 dark:text-primary-400" />,
//       title: 'Make Reservations',
//       description: 'Select your preferred date, time, and party size to book a table at your chosen restaurant instantly.',
//     },
//     {
//       icon: <Award size={32} className="text-primary-600 dark:text-primary-400" />,
//       title: 'Enjoy Your Meal',
//       description: 'Arrive at the restaurant and enjoy a memorable dining experience with guaranteed seating.',
//     },
//   ];

//   return (
//     <section className="py-16 bg-secondary-50 dark:bg-secondary-900">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-serif font-bold text-secondary-900 dark:text-white mb-4">
//             How It Works
//           </h2>
//           <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
//             TableTaste makes booking restaurant tables quick and easy, so you can focus on enjoying your dining experience.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {steps.map((step, index) => (
//             <div 
//               key={index} 
//               className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-sm border border-secondary-200 dark:border-secondary-700 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
//             >
//               <div className="flex flex-col items-center text-center">
//                 <div className="bg-primary-100 dark:bg-primary-900/50 p-4 rounded-full mb-4 w-16 h-16 flex items-center justify-center">
//                   {step.icon}
//                 </div>
//                 <h3 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white mb-2">
//                   {step.title}
//                 </h3>
//                 <p className="text-secondary-600 dark:text-secondary-400">
//                   {step.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HowItWorks;