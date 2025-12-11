import { Restaurant, ReservationSlot } from '../types';

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Trattoria Bella Italia',
    description: 'Authentic Italian cuisine in a cozy setting with hand-crafted pasta and wood-fired pizzas made from traditional recipes passed down through generations.',
    images: [
      'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg',
      'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg',
      'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg'
    ],
    cuisineType: ['Italian', 'Mediterranean'],
    address: {
      street: '123 Pasta Lane',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'USA'
    },
    rating: 4.7,
    priceLevel: 3,
    contactInfo: {
      phone: '+1 (212) 555-1234',
      email: 'info@trattoriabellaitalia.com',
      website: 'https://trattoriabellaitalia.com'
    },
    openingHours: {
      monday: [{ from: '17:00', to: '23:00' }],
      tuesday: [{ from: '17:00', to: '23:00' }],
      wednesday: [{ from: '17:00', to: '23:00' }],
      thursday: [{ from: '17:00', to: '23:00' }],
      friday: [{ from: '12:00', to: '15:00' }, { from: '17:00', to: '23:30' }],
      saturday: [{ from: '12:00', to: '15:00' }, { from: '17:00', to: '23:30' }],
      sunday: [{ from: '12:00', to: '22:00' }]
    },
    tables: [
      { id: 't1', name: 'Window 1', capacity: 2, isAvailable: true },
      { id: 't2', name: 'Window 2', capacity: 2, isAvailable: true },
      { id: 't3', name: 'Center 1', capacity: 4, isAvailable: true },
      { id: 't4', name: 'Center 2', capacity: 4, isAvailable: true },
      { id: 't5', name: 'Garden 1', capacity: 6, isAvailable: true },
      { id: 't6', name: 'Private Room', capacity: 8, isAvailable: true }
    ],
    menuHighlights: [
      {
        id: 'm1',
        name: 'Spaghetti Carbonara',
        description: 'Classic Roman dish with pancetta, eggs, pecorino cheese, and black pepper',
        price: 19.95,
        image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg',
        category: 'Pasta',
        isSpecial: true
      },
      {
        id: 'm2',
        name: 'Margherita Pizza',
        description: 'Traditional pizza with tomato sauce, fresh mozzarella, and basil',
        price: 17.50,
        image: 'https://images.pexels.com/photos/2271194/pexels-photo-2271194.jpeg',
        category: 'Pizza',
        isSpecial: false
      },
      {
        id: 'm3',
        name: 'Tiramisu',
        description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream',
        price: 9.95,
        image: 'https://images.pexels.com/photos/6133457/pexels-photo-6133457.jpeg',
        category: 'Dessert',
        isSpecial: false
      }
    ],
    reviews: [
      {
        id: 'r1',
        userName: 'Emma S.',
        rating: 5,
        comment: 'Best Italian food in the city! The carbonara is to die for.',
        date: '2023-05-15'
      },
      {
        id: 'r2',
        userName: 'Michael T.',
        rating: 4,
        comment: 'Excellent service and authentic dishes. Highly recommend the tiramisu.',
        date: '2023-04-28'
      }
    ]
  },
  {
    id: '2',
    name: 'Sakura Japanese Grill',
    description: 'Modern Japanese cuisine featuring expertly crafted sushi, robata grill specialties, and an extensive sake selection in an elegant, minimalist setting.',
    images: [
      'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg',
      'https://images.pexels.com/photos/2323398/pexels-photo-2323398.jpeg',
      'https://images.pexels.com/photos/858508/pexels-photo-858508.jpeg'
    ],
    cuisineType: ['Japanese', 'Sushi', 'Asian Fusion'],
    address: {
      street: '456 Sakura Street',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94103',
      country: 'USA'
    },
    rating: 4.8,
    priceLevel: 4,
    contactInfo: {
      phone: '+1 (415) 555-6789',
      email: 'reservations@sakuragrill.com',
      website: 'https://sakuragrill.com'
    },
    openingHours: {
      monday: [{ from: '17:30', to: '22:30' }],
      tuesday: [{ from: '17:30', to: '22:30' }],
      wednesday: [{ from: '17:30', to: '22:30' }],
      thursday: [{ from: '17:30', to: '22:30' }],
      friday: [{ from: '17:30', to: '23:30' }],
      saturday: [{ from: '17:30', to: '23:30' }],
      sunday: [{ from: '17:30', to: '22:00' }]
    },
    tables: [
      { id: 't1', name: 'Sushi Bar 1', capacity: 2, isAvailable: true },
      { id: 't2', name: 'Sushi Bar 2', capacity: 2, isAvailable: true },
      { id: 't3', name: 'Tatami Room 1', capacity: 4, isAvailable: true },
      { id: 't4', name: 'Tatami Room 2', capacity: 6, isAvailable: true },
      { id: 't5', name: 'Main Dining 1', capacity: 4, isAvailable: true },
      { id: 't6', name: 'Main Dining 2', capacity: 6, isAvailable: true }
    ],
    menuHighlights: [
      {
        id: 'm1',
        name: 'Omakase Sushi',
        description: 'Chef\'s selection of premium seasonal sushi and sashimi',
        price: 65.00,
        image: 'https://images.pexels.com/photos/2098143/pexels-photo-2098143.jpeg',
        category: 'Sushi',
        isSpecial: true
      },
      {
        id: 'm2',
        name: 'Wagyu Beef Robata',
        description: 'A5 Wagyu beef skewers grilled over Japanese charcoal',
        price: 45.00,
        image: 'https://images.pexels.com/photos/8969237/pexels-photo-8969237.jpeg',
        category: 'Grill',
        isSpecial: true
      },
      {
        id: 'm3',
        name: 'Matcha Green Tea Mochi',
        description: 'House-made mochi with matcha green tea ice cream',
        price: 12.00,
        image: 'https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg',
        category: 'Dessert',
        isSpecial: false
      }
    ],
    reviews: [
      {
        id: 'r1',
        userName: 'David L.',
        rating: 5,
        comment: 'Exceptional sushi and impeccable service. Worth every penny!',
        date: '2023-06-02'
      },
      {
        id: 'r2',
        userName: 'Sophia K.',
        rating: 5,
        comment: 'The omakase experience was incredible. Can\'t wait to return!',
        date: '2023-05-19'
      }
    ]
  },
  {
    id: '3',
    name: 'Le Petit Bistro',
    description: 'Charming French bistro offering classic dishes with a modern twist, sourcing seasonal ingredients from local farms and featuring an extensive French wine list.',
    images: [
      'https://images.pexels.com/photos/1579739/pexels-photo-1579739.jpeg',
      'https://images.pexels.com/photos/541216/pexels-photo-541216.jpeg',
      'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg'
    ],
    cuisineType: ['French', 'European'],
    address: {
      street: '789 Rue Principale',
      city: 'Chicago',
      state: 'IL',
      postalCode: '60611',
      country: 'USA'
    },
    rating: 4.6,
    priceLevel: 3,
    contactInfo: {
      phone: '+1 (312) 555-9012',
      email: 'bonjour@lepetitbistro.com',
      website: 'https://lepetitbistro.com'
    },
    openingHours: {
      monday: [{ from: '18:00', to: '22:00' }],
      tuesday: [{ from: '18:00', to: '22:00' }],
      wednesday: [{ from: '18:00', to: '22:00' }],
      thursday: [{ from: '18:00', to: '23:00' }],
      friday: [{ from: '18:00', to: '23:00' }],
      saturday: [{ from: '11:30', to: '14:30' }, { from: '18:00', to: '23:00' }],
      sunday: [{ from: '11:30', to: '14:30' }]
    },
    tables: [
      { id: 't1', name: 'Window 1', capacity: 2, isAvailable: true },
      { id: 't2', name: 'Window 2', capacity: 2, isAvailable: true },
      { id: 't3', name: 'Banquette 1', capacity: 4, isAvailable: true },
      { id: 't4', name: 'Banquette 2', capacity: 4, isAvailable: true },
      { id: 't5', name: 'Center 1', capacity: 6, isAvailable: true },
      { id: 't6', name: 'Private Dining', capacity: 10, isAvailable: true }
    ],
    menuHighlights: [
      {
        id: 'm1',
        name: 'Coq au Vin',
        description: 'Traditional French dish of chicken braised with wine, lardons, mushrooms, and garlic',
        price: 32.00,
        image: 'https://images.pexels.com/photos/8969760/pexels-photo-8969760.jpeg',
        category: 'Main Course',
        isSpecial: true
      },
      {
        id: 'm2',
        name: 'Beef Bourguignon',
        description: 'Slow-cooked beef stew with red wine, mushrooms, pearl onions, and bacon',
        price: 36.00,
        image: 'https://images.pexels.com/photos/6287527/pexels-photo-6287527.jpeg',
        category: 'Main Course',
        isSpecial: false
      },
      {
        id: 'm3',
        name: 'Crème Brûlée',
        description: 'Classic vanilla custard with a caramelized sugar crust',
        price: 12.00,
        image: 'https://images.pexels.com/photos/13305298/pexels-photo-13305298.jpeg',
        category: 'Dessert',
        isSpecial: false
      }
    ],
    reviews: [
      {
        id: 'r1',
        userName: 'Robert M.',
        rating: 5,
        comment: 'Excellent French cuisine. The beef bourguignon was exquisite!',
        date: '2023-05-05'
      },
      {
        id: 'r2',
        userName: 'Jennifer P.',
        rating: 4,
        comment: 'Lovely atmosphere and delicious food. Service was a bit slow.',
        date: '2023-04-18'
      }
    ]
  }
];

export const generateAvailableSlots = (
  date: string,
  restaurantId: string
): ReservationSlot[] => {
  const restaurant = restaurants.find(r => r.id === restaurantId);
  if (!restaurant) return [];

  // Get day of week from date
  const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'lowercase' });
  const openingTimes = restaurant.openingHours[dayOfWeek as keyof typeof restaurant.openingHours];

  const slots: ReservationSlot[] = [];
  let slotId = 1;

  openingTimes.forEach(timeRange => {
    const [fromHour, fromMinute] = timeRange.from.split(':').map(Number);
    const [toHour, toMinute] = timeRange.to.split(':').map(Number);
    
    let currentHour = fromHour;
    let currentMinute = fromMinute;
    
    // Generate slots every 30 minutes
    while (
      currentHour < toHour || 
      (currentHour === toHour && currentMinute < toMinute - 30)
    ) {
      const time = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;
      
      // Randomly determine available tables (between 1 and the total number of tables)
      const availableTables = Math.floor(Math.random() * restaurant.tables.length) + 1;
      
      slots.push({
        id: `slot-${slotId++}`,
        time,
        date,
        availableTables
      });
      
      // Advance time by 30 minutes
      currentMinute += 30;
      if (currentMinute >= 60) {
        currentHour += 1;
        currentMinute = 0;
      }
    }
  });
  
  return slots;
};

export const cities = [
  "New York", 
  "San Francisco", 
  "Chicago", 
  "Los Angeles", 
  "Miami", 
  "Boston", 
  "Seattle", 
  "Austin", 
  "Denver", 
  "Portland"
];

export const cuisineTypes = [
  "Italian",
  "Japanese",
  "French",
  "American",
  "Mexican",
  "Chinese",
  "Indian",
  "Thai",
  "Mediterranean",
  "Steakhouse",
  "Seafood",
  "Vegetarian",
  "Vegan",
  "BBQ",
  "Korean"
];