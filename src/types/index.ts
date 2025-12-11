// export interface Restaurant {
//   id: string;
//   name: string;
//   description: string;
//   mainImage: string;
//   cuisines: string[];
//   location: { city: string; area: string };
//   openingHours: string;
//   tables: Table[];
//   resRating: [
//     {
//       averageRating: number;
//       totalRatings: number;
//     }
//   ];
//   availableSlots: [{ time: string; availableTableId: string[] }];
// }

export interface Restaurant {
  id: string;
  name: string;
  mainImage: string;
  subImages: string[];
  location: {
    city: string;
    area: string;
  };
  mainCuisine: {
    name: string;
    menu: string[];
  };
  subCuisines: {
    name: string;
    menu?: string[];
  }[];
  numberOfTables: number;
  openTime: string;
  closeTime: string;
  perPersonPrice: {
    price?: number;
    minimumDeposite: number;
  };
  policies: string[];
  diningDuration?: number;
  contactNo: string;
  description: string;
  dressCode: string;
  executiveChef: string;
  expenseType: 'Low' | 'Medium' | 'High';
  paymentOptions: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  website?: string;
}

export interface OpeningHours {
  monday: TimeRange[];
  tuesday: TimeRange[];
  wednesday: TimeRange[];
  thursday: TimeRange[];
  friday: TimeRange[];
  saturday: TimeRange[];
  sunday: TimeRange[];
}

export interface TimeRange {
  from: string; // HH:MM format
  to: string; // HH:MM format
}

export interface Table {
  id: string;
  name: string;
  capacity: number;
  isAvailable: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  isSpecial: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ReservationSlot {
  id: string;
  time: string; // HH:MM format
  date: string; // ISO format
  availableTables: number;
}

export interface Reservation {
  id: string;
  restaurantId: string;
  customerId: string;
  date: string;
  time: string;
  partySize: number;
  tableIds: string[];
  status: "pending" | "confirmed" | "cancelled" | "completed";
  specialRequests?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  reservations: Reservation[];
}

export interface SearchFilters {
  city?: string;
  date?: string;
  time?: string;
  partySize?: number;
  cuisineType?: string[];
  priceLevel?: number[];
}

export interface ReservationDetailsProps {
  restaurantName: string;
  date: string;
  time: string;
  partySize: number;
  points?: number;
  confirmationNumber?: string;
}

export interface DineLocationProps {
  restaurantId: string;
  people: number;
  reservationDate: string;
  reservationTime: string;
}

export interface reserveTableForBookingProps {
  restaurantId: string;
  tableId: string;
}

export interface bookingDataType {
  restaurantId?: string;
  tableId: string;
  reservationDate?: string;
  reservationTime?: string;
  partySize: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
  SpecialOccasion: string;
  AccessibilityNeeds: string;
}
