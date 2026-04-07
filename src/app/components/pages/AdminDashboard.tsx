import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus, Edit, Trash2, TrendingUp, Users, Car, DollarSign } from 'lucide-react';
import { store, mockParkingLocations, mockBookings } from '../../store/mockData';

export function AdminDashboard() {
  const navigate = useNavigate();
  const currentUser = store.getCurrentUser();
  const [activeTab, setActiveTab] = useState<'overview' | 'locations' | 'bookings'>('overview');

  if (!currentUser?.isAdmin) {
    navigate('/');
    return null;
  }

  const totalRevenue = mockBookings.reduce((sum, b) => sum + b.totalCost, 0);
  const totalSlots = mockParkingLocations.reduce((sum, p) => sum + p.totalSlots, 0);
  const occupiedSlots = mockParkingLocations.reduce((sum, p) => sum + (p.totalSlots - p.availableSlots), 0);
  const occupancyRate = ((occupiedSlots / totalSlots) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="mb-2">Admin Dashboard</h1>
          <p className="text-white/80">Manage parking locations and monitor performance</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-primary/10 rounded-lg p-3">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div className="text-2xl mb-1">₹{totalRevenue.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Total Revenue</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-accent/10 rounded-lg p-3">
                <Users className="w-6 h-6 text-accent" />
              </div>
            </div>
            <div className="text-2xl mb-1">{mockBookings.length}</div>
            <div className="text-sm text-muted-foreground">Total Bookings</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-primary/10 rounded-lg p-3">
                <Car className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="text-2xl mb-1">{totalSlots}</div>
            <div className="text-sm text-muted-foreground">Total Slots</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-accent/10 rounded-lg p-3">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
            </div>
            <div className="text-2xl mb-1">{occupancyRate}%</div>
            <div className="text-sm text-muted-foreground">Occupancy Rate</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
          <div className="border-b border-border">
            <div className="flex">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-4 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('locations')}
                className={`px-6 py-4 transition-colors ${
                  activeTab === 'locations'
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Locations
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`px-6 py-4 transition-colors ${
                  activeTab === 'bookings'
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Bookings
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {mockBookings.slice(0, 5).map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 bg-secondary rounded-lg"
                      >
                        <div>
                          <div className="font-semibold mb-1">{booking.parkingName}</div>
                          <div className="text-sm text-muted-foreground">
                            Slot {booking.slotNumber} - {new Date(booking.date).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-primary font-semibold">₹{booking.totalCost}</div>
                          <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                            booking.status === 'active'
                              ? 'bg-accent/10 text-accent'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {booking.status}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4">Top Performing Locations</h3>
                  <div className="space-y-3">
                    {mockParkingLocations.slice(0, 3).map((location) => {
                      const occupancy = ((location.totalSlots - location.availableSlots) / location.totalSlots) * 100;
                      return (
                        <div key={location.id} className="p-4 bg-secondary rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <div className="font-semibold">{location.name}</div>
                            <div className="text-sm text-muted-foreground">{occupancy.toFixed(0)}% occupied</div>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-primary rounded-full h-2 transition-all"
                              style={{ width: `${occupancy}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'locations' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3>Parking Locations</h3>
                  <button className="bg-primary text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Location
                  </button>
                </div>
                <div className="space-y-4">
                  {mockParkingLocations.map((location) => (
                    <div
                      key={location.id}
                      className="flex flex-col md:flex-row justify-between gap-4 p-4 border border-border rounded-lg hover:border-primary/50 transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="mb-1">{location.name}</h4>
                        <div className="text-sm text-muted-foreground mb-2">
                          {location.address}, {location.city}
                        </div>
                        <div className="flex gap-4 text-sm">
                          <span>Total: {location.totalSlots}</span>
                          <span className="text-accent">Available: {location.availableSlots}</span>
                          <span>₹{location.pricePerHour}/hr</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center gap-2">
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                        <button className="px-4 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors flex items-center gap-2">
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div>
                <h3 className="mb-6">All Bookings</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4">Booking ID</th>
                        <th className="text-left py-3 px-4">Location</th>
                        <th className="text-left py-3 px-4">Slot</th>
                        <th className="text-left py-3 px-4">Date</th>
                        <th className="text-left py-3 px-4">Time</th>
                        <th className="text-left py-3 px-4">Amount</th>
                        <th className="text-left py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockBookings.map((booking) => (
                        <tr key={booking.id} className="border-b border-border hover:bg-secondary/50">
                          <td className="py-3 px-4">{booking.id}</td>
                          <td className="py-3 px-4">{booking.parkingName}</td>
                          <td className="py-3 px-4">
                            <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm">
                              {booking.slotNumber}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm">{new Date(booking.date).toLocaleDateString()}</td>
                          <td className="py-3 px-4 text-sm">{booking.startTime}</td>
                          <td className="py-3 px-4 text-primary font-semibold">₹{booking.totalCost}</td>
                          <td className="py-3 px-4">
                            <span className={`text-xs px-3 py-1 rounded-full ${
                              booking.status === 'active'
                                ? 'bg-accent/10 text-accent'
                                : booking.status === 'completed'
                                ? 'bg-primary/10 text-primary'
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {booking.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
