import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, MapPin, Shield, Clock, CreditCard, Star } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();
  const [searchLocation, setSearchLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchLocation.trim()) {
      navigate(`/search?location=${encodeURIComponent(searchLocation)}`);
    }
  };

  const features = [
    {
      icon: <MapPin className="w-8 h-8 text-primary" />,
      title: 'Easy Location Search',
      description: 'Find parking spots near your destination in seconds'
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: '24/7 Security',
      description: 'All parking locations have CCTV and security personnel'
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: 'Real-time Availability',
      description: 'Check slot availability in real-time before booking'
    },
    {
      icon: <CreditCard className="w-8 h-8 text-primary" />,
      title: 'Secure Payment',
      description: 'Multiple payment options with secure checkout'
    }
  ];

  const stats = [
    { value: '50+', label: 'Parking Locations' },
    { value: '10K+', label: 'Happy Users' },
    { value: '5000+', label: 'Parking Slots' },
    { value: '4.8', label: 'Average Rating' }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-foreground">
            Find Your Perfect
            <span className="text-primary"> Parking Spot</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Book parking slots instantly at malls, offices, airports, and more. Save time and park with confidence.
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-3 flex flex-col sm:flex-row gap-3">
              <div className="flex-1 flex items-center gap-3 px-4">
                <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Enter city, area, or landmark..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="flex-1 outline-none bg-transparent"
                />
              </div>
              <button
                type="submit"
                className="bg-primary text-white px-8 py-4 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Search Parking
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {['Downtown', 'Airport', 'Tech Park', 'Central Mall'].map((location) => (
              <button
                key={location}
                onClick={() => navigate(`/search?location=${location}`)}
                className="px-5 py-2 bg-white rounded-full text-sm hover:bg-primary hover:text-white transition-colors shadow-sm"
              >
                {location}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl md:text-4xl text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Why Choose ParkEasy?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We make parking simple, secure, and stress-free with our comprehensive features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-border"
              >
                <div className="bg-primary/10 rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Ready to Park Smarter?</h2>
          <p className="text-lg mb-8 text-white/90">
            Join thousands of happy users and never worry about parking again
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/search')}
              className="bg-white text-primary px-8 py-4 rounded-xl hover:bg-white/90 transition-colors"
            >
              Find Parking Now
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="bg-accent text-white px-8 py-4 rounded-xl hover:opacity-90 transition-opacity"
            >
              Create Free Account
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-center mb-12">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Daily Commuter',
                rating: 5,
                text: 'ParkEasy saved me so much time! I can book my spot before leaving home.'
              },
              {
                name: 'Mike Chen',
                role: 'Business Owner',
                rating: 5,
                text: 'The admin dashboard makes managing our parking facility a breeze.'
              },
              {
                name: 'Emily Davis',
                role: 'Delivery Driver',
                rating: 5,
                text: 'Quick booking and easy navigation. Perfect for my delivery routes!'
              }
            ].map((review, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl p-6 border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{review.text}"</p>
                <div>
                  <div className="font-semibold">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
