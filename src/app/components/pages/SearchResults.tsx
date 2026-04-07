import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { MapPin, Star, Navigation, Filter, SlidersHorizontal } from 'lucide-react';
import { mockParkingLocations, ParkingLocation } from '../../store/mockData';

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = searchParams.get('location') || '';

  const [filteredLocations, setFilteredLocations] = useState<ParkingLocation[]>(mockParkingLocations);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [maxDistance, setMaxDistance] = useState(5);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<'distance' | 'price' | 'rating'>('distance');

  useEffect(() => {
    let results = [...mockParkingLocations];

    if (location) {
      results = results.filter(
        (p) =>
          p.city.toLowerCase().includes(location.toLowerCase()) ||
          p.name.toLowerCase().includes(location.toLowerCase())
      );
    }

    results = results.filter(
      (p) =>
        p.pricePerHour >= priceRange[0] &&
        p.pricePerHour <= priceRange[1] &&
        p.distance <= maxDistance &&
        p.rating >= minRating
    );

    results.sort((a, b) => {
      if (sortBy === 'distance') return a.distance - b.distance;
      if (sortBy === 'price') return a.pricePerHour - b.pricePerHour;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

    setFilteredLocations(results);
  }, [location, priceRange, maxDistance, minRating, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-white border-b border-border py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="mb-2">
            Parking Near <span className="text-primary">{location || 'You'}</span>
          </h1>
          <p className="text-muted-foreground">
            Found {filteredLocations.length} parking locations
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:hidden">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full bg-white rounded-xl px-4 py-3 flex items-center justify-center gap-2 border border-border"
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filters & Sort
            </button>
          </div>

          <aside className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Filter className="w-5 h-5 text-primary" />
                  <h3>Filters</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input-background"
                    >
                      <option value="distance">Distance</option>
                      <option value="price">Price</option>
                      <option value="rating">Rating</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">
                      Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}/hr
                    </label>
                    <div className="space-y-2">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">
                      Max Distance: {maxDistance} km
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="10"
                      step="0.5"
                      value={maxDistance}
                      onChange={(e) => setMaxDistance(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">
                      Minimum Rating: {minRating} stars
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="5"
                      step="0.5"
                      value={minRating}
                      onChange={(e) => setMinRating(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <button
                    onClick={() => {
                      setPriceRange([0, 100]);
                      setMaxDistance(5);
                      setMinRating(0);
                      setSortBy('distance');
                    }}
                    className="w-full py-2 text-sm text-primary hover:bg-primary/5 rounded-lg transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="grid grid-cols-1 gap-6">
              {filteredLocations.map((parking) => (
                <div
                  key={parking.id}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-border cursor-pointer"
                  onClick={() => navigate(`/parking/${parking.id}`)}
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="mb-1">{parking.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            <span>{parking.address}, {parking.city}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 bg-accent/10 px-3 py-1 rounded-full">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          <span className="text-sm">{parking.rating}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {parking.features.slice(0, 3).map((feature, i) => (
                          <span
                            key={i}
                            className="text-xs px-3 py-1 bg-primary/5 text-primary rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Navigation className="w-4 h-4 text-muted-foreground" />
                          <span>{parking.distance} km away</span>
                        </div>
                        <div className="text-muted-foreground">
                          {parking.availableSlots} / {parking.totalSlots} available
                        </div>
                      </div>
                    </div>

                    <div className="md:w-48 flex flex-row md:flex-col justify-between md:justify-start items-end md:items-end gap-4">
                      <div className="text-right">
                        <div className="text-3xl text-primary">₹{parking.pricePerHour}</div>
                        <div className="text-sm text-muted-foreground">per hour</div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/parking/${parking.id}`);
                        }}
                        className="bg-primary text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {filteredLocations.length === 0 && (
                <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-border">
                  <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="mb-2">No parking found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your filters or search in a different location
                  </p>
                  <button
                    onClick={() => navigate('/')}
                    className="bg-primary text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
                  >
                    Back to Home
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
