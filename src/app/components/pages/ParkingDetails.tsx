import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { MapPin, Star, Shield, Clock, Navigation, Car, Bike, Check } from 'lucide-react';
import { mockParkingLocations, store } from '../../store/mockData';

export function ParkingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const parking = mockParkingLocations.find((p) => p.id === id);

  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [vehicleType, setVehicleType] = useState<'car' | 'bike'>('car');

  if (!parking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4">Parking location not found</h2>
          <button
            onClick={() => navigate('/search')}
            className="bg-primary text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  const generateSlots = (type: 'car' | 'bike', count: number) => {
    const prefix = type === 'car' ? 'C' : 'B';
    const slots = [];
    for (let i = 1; i <= count; i++) {
      const row = String.fromCharCode(65 + Math.floor((i - 1) / 10));
      const num = ((i - 1) % 10) + 1;
      const slotId = `${prefix}-${row}${num}`;
      const isAvailable = Math.random() > 0.3;
      slots.push({ id: slotId, available: isAvailable });
    }
    return slots;
  };

  const carSlots = generateSlots('car', 24);
  const bikeSlots = generateSlots('bike', 16);
  const slots = vehicleType === 'car' ? carSlots : bikeSlots;

  const calculateDuration = () => {
    const start = new Date(`2000-01-01T${startTime}`);
    const end = new Date(`2000-01-01T${endTime}`);
    return Math.max(0, (end.getTime() - start.getTime()) / (1000 * 60 * 60));
  };

  const duration = calculateDuration();
  const totalCost = duration * parking.pricePerHour;

  const handleBookNow = () => {
    if (!store.isAuthenticated()) {
      navigate('/login');
      return;
    }

    if (!selectedSlot) {
      alert('Please select a parking slot');
      return;
    }

    navigate('/booking', {
      state: {
        parking,
        slot: selectedSlot,
        date: selectedDate,
        startTime,
        endTime,
        duration,
        totalCost,
        vehicleType
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-white border-b border-border py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div>
              <h1 className="mb-2">{parking.name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground mb-4">
                <MapPin className="w-5 h-5" />
                <span>{parking.address}, {parking.city}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 bg-accent/10 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span>{parking.rating}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Navigation className="w-4 h-4 text-muted-foreground" />
                  <span>{parking.distance} km away</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl text-primary mb-1">₹{parking.pricePerHour}</div>
              <div className="text-muted-foreground">per hour</div>
              <div className="text-sm text-accent mt-2">
                {parking.availableSlots} slots available
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h3 className="mb-4">Features & Amenities</h3>
              <div className="grid grid-cols-2 gap-4">
                {parking.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-primary/10 rounded-lg p-2">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <div className="flex items-center justify-between mb-6">
                <h3>Select Parking Slot</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setVehicleType('car')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      vehicleType === 'car'
                        ? 'bg-primary text-white'
                        : 'bg-secondary text-foreground'
                    }`}
                  >
                    <Car className="w-4 h-4" />
                    Car
                  </button>
                  <button
                    onClick={() => setVehicleType('bike')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      vehicleType === 'bike'
                        ? 'bg-primary text-white'
                        : 'bg-secondary text-foreground'
                    }`}
                  >
                    <Bike className="w-4 h-4" />
                    Bike
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2 mb-4">
                {slots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => slot.available && setSelectedSlot(slot.id)}
                    disabled={!slot.available}
                    className={`aspect-square rounded-lg text-xs transition-all ${
                      selectedSlot === slot.id
                        ? 'bg-primary text-white shadow-md scale-105'
                        : slot.available
                        ? 'bg-accent/10 text-accent hover:bg-accent/20 border-2 border-accent/30'
                        : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                    }`}
                  >
                    {slot.id}
                  </button>
                ))}
              </div>

              <div className="flex gap-6 text-sm pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-accent/10 border-2 border-accent/30"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-muted"></div>
                  <span>Occupied</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border sticky top-24">
              <h3 className="mb-4">Booking Details</h3>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm mb-2">Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input-background"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Start Time</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input-background"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">End Time</label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input-background"
                  />
                </div>
              </div>

              <div className="bg-primary/5 rounded-lg p-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Duration</span>
                  <span className="font-semibold">{duration.toFixed(1)} hours</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Rate per hour</span>
                  <span>₹{parking.pricePerHour}</span>
                </div>
                <div className="border-t border-primary/20 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span>Total Cost</span>
                    <span className="text-xl text-primary">₹{totalCost.toFixed(0)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleBookNow}
                disabled={!selectedSlot || duration <= 0}
                className="w-full bg-primary text-white py-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {selectedSlot ? 'Book Now' : 'Select a Slot'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
