export interface ParkingLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  totalSlots: number;
  availableSlots: number;
  pricePerHour: number;
  rating: number;
  distance: number;
  features: string[];
  slotTypes: {
    car: number;
    bike: number;
  };
}

export interface Booking {
  id: string;
  parkingId: string;
  parkingName: string;
  slotNumber: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  totalCost: number;
  status: 'active' | 'completed' | 'cancelled';
  vehicleType: 'car' | 'bike';
}

export const mockParkingLocations: ParkingLocation[] = [
  {
    id: '1',
    name: 'Central Mall Parking',
    address: '123 Main Street',
    city: 'Downtown',
    lat: 40.7128,
    lng: -74.0060,
    totalSlots: 200,
    availableSlots: 45,
    pricePerHour: 50,
    rating: 4.5,
    distance: 0.5,
    features: ['24/7 Security', 'CCTV', 'Covered Parking', 'EV Charging'],
    slotTypes: { car: 150, bike: 50 }
  },
  {
    id: '2',
    name: 'Tech Park Premium',
    address: '456 Innovation Drive',
    city: 'Tech District',
    lat: 40.7580,
    lng: -73.9855,
    totalSlots: 350,
    availableSlots: 120,
    pricePerHour: 40,
    rating: 4.8,
    distance: 1.2,
    features: ['24/7 Security', 'CCTV', 'Valet Service', 'Car Wash'],
    slotTypes: { car: 280, bike: 70 }
  },
  {
    id: '3',
    name: 'Airport Express Parking',
    address: '789 Terminal Road',
    city: 'Airport Zone',
    lat: 40.6413,
    lng: -73.7781,
    totalSlots: 500,
    availableSlots: 200,
    pricePerHour: 60,
    rating: 4.3,
    distance: 2.8,
    features: ['24/7 Security', 'CCTV', 'Shuttle Service', 'Long-term Parking'],
    slotTypes: { car: 400, bike: 100 }
  },
  {
    id: '4',
    name: 'Green Valley Residency',
    address: '321 Garden Lane',
    city: 'Green Valley',
    lat: 40.7489,
    lng: -73.9680,
    totalSlots: 150,
    availableSlots: 30,
    pricePerHour: 35,
    rating: 4.6,
    distance: 1.8,
    features: ['24/7 Security', 'CCTV', 'Covered Parking'],
    slotTypes: { car: 100, bike: 50 }
  },
  {
    id: '5',
    name: 'Metro Station Hub',
    address: '555 Metro Plaza',
    city: 'City Center',
    lat: 40.7614,
    lng: -73.9776,
    totalSlots: 180,
    availableSlots: 55,
    pricePerHour: 45,
    rating: 4.4,
    distance: 0.8,
    features: ['24/7 Security', 'CCTV', 'Metro Connected', 'Bike Parking'],
    slotTypes: { car: 120, bike: 60 }
  },
];

export const mockBookings: Booking[] = [
  {
    id: 'B001',
    parkingId: '1',
    parkingName: 'Central Mall Parking',
    slotNumber: 'A-45',
    date: '2026-04-06',
    startTime: '10:00',
    endTime: '14:00',
    duration: 4,
    totalCost: 200,
    status: 'active',
    vehicleType: 'car'
  },
  {
    id: 'B002',
    parkingId: '2',
    parkingName: 'Tech Park Premium',
    slotNumber: 'B-22',
    date: '2026-04-05',
    startTime: '09:00',
    endTime: '18:00',
    duration: 9,
    totalCost: 360,
    status: 'completed',
    vehicleType: 'car'
  },
];

class Store {
  private currentUser: { name: string; email: string; isAdmin: boolean } | null = null;
  private bookings: Booking[] = [...mockBookings];

  login(email: string, password: string) {
    if (email === 'admin@parking.com' && password === 'admin') {
      this.currentUser = { name: 'Admin User', email, isAdmin: true };
      return true;
    } else if (email && password) {
      this.currentUser = { name: 'John Doe', email, isAdmin: false };
      return true;
    }
    return false;
  }

  signup(name: string, email: string, password: string) {
    this.currentUser = { name, email, isAdmin: false };
    return true;
  }

  logout() {
    this.currentUser = null;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isAuthenticated() {
    return this.currentUser !== null;
  }

  getBookings() {
    return this.bookings;
  }

  addBooking(booking: Booking) {
    this.bookings.push(booking);
  }

  cancelBooking(bookingId: string) {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = 'cancelled';
    }
  }
}

export const store = new Store();
