import { useNavigate } from 'react-router';
import { Calendar, Clock, MapPin, XCircle, Navigation, Car, Bike } from 'lucide-react';
import { store } from '../../store/mockData';

export function UserDashboard() {
  const navigate = useNavigate();
  const currentUser = store.getCurrentUser();
  const bookings = store.getBookings();

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const activeBookings = bookings.filter(b => b.status === 'active');
  const pastBookings = bookings.filter(b => b.status !== 'active');

  const handleCancelBooking = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      store.cancelBooking(bookingId);
      window.location.reload();
    }
  };

  const BookingCard = ({ booking }: { booking: typeof bookings[0] }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-primary text-white rounded-lg px-3 py-1">
              {booking.slotNumber}
            </div>
            <div>
              <h4>{booking.parkingName}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                {booking.vehicleType === 'car' ? (
                  <Car className="w-4 h-4" />
                ) : (
                  <Bike className="w-4 h-4" />
                )}
                <span className="capitalize">{booking.vehicleType}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{new Date(booking.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{booking.startTime} - {booking.endTime}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between items-end gap-3">
          <div className="text-right">
            <div className="text-2xl text-primary">₹{booking.totalCost}</div>
            <div className="text-sm text-muted-foreground">{booking.duration} hours</div>
          </div>

          <div className="flex gap-2">
            {booking.status === 'active' && (
              <>
                <button
                  onClick={() => navigate(`/parking/${booking.parkingId}`)}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm flex items-center gap-2"
                >
                  <Navigation className="w-4 h-4" />
                  Navigate
                </button>
                <button
                  onClick={() => handleCancelBooking(booking.id)}
                  className="px-4 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors text-sm flex items-center gap-2"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel
                </button>
              </>
            )}
            {booking.status === 'completed' && (
              <span className="px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm">
                Completed
              </span>
            )}
            {booking.status === 'cancelled' && (
              <span className="px-4 py-2 bg-muted text-muted-foreground rounded-lg text-sm">
                Cancelled
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-white border-b border-border py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="mb-2">My Bookings</h1>
          <p className="text-muted-foreground">Manage your parking reservations</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-xl p-6 shadow-sm">
            <div className="text-3xl mb-2">{activeBookings.length}</div>
            <div className="text-sm text-white/80">Active Bookings</div>
          </div>
          <div className="bg-gradient-to-br from-accent to-accent/80 text-white rounded-xl p-6 shadow-sm">
            <div className="text-3xl mb-2">{bookings.length}</div>
            <div className="text-sm text-white/80">Total Bookings</div>
          </div>
          <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-6 shadow-sm border border-border">
            <div className="text-3xl mb-2 text-primary">
              ₹{bookings.reduce((sum, b) => sum + b.totalCost, 0)}
            </div>
            <div className="text-sm text-muted-foreground">Total Spent</div>
          </div>
        </div>

        {activeBookings.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4">Active Bookings</h2>
            <div className="space-y-4">
              {activeBookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </div>
          </div>
        )}

        {pastBookings.length > 0 && (
          <div>
            <h2 className="mb-4">Booking History</h2>
            <div className="space-y-4">
              {pastBookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </div>
          </div>
        )}

        {bookings.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-border">
            <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="mb-2">No Bookings Yet</h3>
            <p className="text-muted-foreground mb-6">
              Start by finding a parking spot near you
            </p>
            <button
              onClick={() => navigate('/search')}
              className="bg-primary text-white px-8 py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              Find Parking
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
