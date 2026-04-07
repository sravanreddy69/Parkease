import { useLocation, useNavigate } from 'react-router';
import { MapPin, Calendar, Clock, Car, Bike, CreditCard } from 'lucide-react';

export function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  if (!bookingData) {
    navigate('/search');
    return null;
  }

  const { parking, slot, date, startTime, endTime, duration, totalCost, vehicleType } = bookingData;

  const handleConfirmBooking = () => {
    navigate('/payment', { state: bookingData });
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="mb-2">Confirm Your Booking</h1>
          <p className="text-muted-foreground">Review your booking details before proceeding to payment</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h3 className="mb-4">Parking Location</h3>
              <div className="space-y-3">
                <div>
                  <div className="font-semibold mb-1">{parking.name}</div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{parking.address}, {parking.city}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h3 className="mb-4">Booking Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div className="flex items-center gap-3">
                    {vehicleType === 'car' ? (
                      <Car className="w-5 h-5 text-primary" />
                    ) : (
                      <Bike className="w-5 h-5 text-primary" />
                    )}
                    <span className="text-sm text-muted-foreground">Vehicle Type</span>
                  </div>
                  <span className="font-semibold capitalize">{vehicleType}</span>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary text-white rounded-lg px-3 py-1 text-sm">
                      {slot}
                    </div>
                    <span className="text-sm text-muted-foreground">Slot Number</span>
                  </div>
                  <span className="font-semibold">₹{parking.pricePerHour}/hr</span>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Date</span>
                  </div>
                  <span className="font-semibold">
                    {new Date(date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Time</span>
                  </div>
                  <span className="font-semibold">
                    {startTime} - {endTime}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Duration</span>
                  </div>
                  <span className="font-semibold">{duration.toFixed(1)} hours</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20">
              <h4 className="mb-3">Important Information</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Please arrive on time to avoid slot cancellation</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Cancellation is free up to 1 hour before start time</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Present your booking confirmation at the entrance</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Additional charges apply for overtime parking</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border sticky top-24">
              <h3 className="mb-6">Payment Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Parking Fee</span>
                  <span>₹{totalCost.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Service Fee</span>
                  <span>₹{(totalCost * 0.05).toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST (18%)</span>
                  <span>₹{(totalCost * 0.18).toFixed(0)}</span>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total Amount</span>
                    <span className="text-2xl text-primary font-semibold">
                      ₹{(totalCost * 1.23).toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleConfirmBooking}
                className="w-full bg-primary text-white py-4 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                Proceed to Payment
              </button>

              <button
                onClick={() => navigate(-1)}
                className="w-full mt-3 bg-secondary text-foreground py-3 rounded-xl hover:bg-muted transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
