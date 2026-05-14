import { useState } from 'react';
import { Compass, ArrowLeft, MapPin, Navigation, Star, Clock } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';

interface NearbyPlace {
  id: string;
  name: string;
  type: string;
  distance: string;
  rating: number;
  description: string;
  isOpen: boolean;
}

export function Explore() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: Compass },
    { id: 'monuments', label: 'Monuments', icon: MapPin },
    { id: 'museums', label: 'Museums', icon: Star },
    { id: 'restaurants', label: 'Food', icon: Clock },
  ];

  const nearbyPlaces: NearbyPlace[] = [
    {
      id: '1',
      name: 'Eiffel Tower',
      type: 'Monument',
      distance: '550m',
      rating: 4.8,
      description: 'Iconic iron tower built in 1889',
      isOpen: true,
    },
    {
      id: '2',
      name: 'Louvre Museum',
      type: 'Museum',
      distance: '1.2km',
      rating: 4.9,
      description: 'World\'s largest art museum',
      isOpen: true,
    },
    {
      id: '3',
      name: 'Notre-Dame Cathedral',
      type: 'Monument',
      distance: '800m',
      rating: 4.7,
      description: 'Medieval Catholic cathedral',
      isOpen: false,
    },
    {
      id: '4',
      name: 'Café de Flore',
      type: 'Restaurant',
      distance: '300m',
      rating: 4.5,
      description: 'Historic Parisian café',
      isOpen: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <VoiceButton />
      <EmergencyButton />
      
      {/* Header */}
      <div className="bg-[#1a1a24] border-b border-[rgba(255,255,255,0.1)] p-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="p-3 hover:bg-[#2d2d3d] rounded-xl transition-all"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h2 className="text-white flex-1">Explore Nearby</h2>
          <Compass size={24} className="text-[#4a90ff]" aria-hidden="true" />
        </div>
      </div>

      <div className="p-6 pb-24 max-w-2xl mx-auto">
        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl whitespace-nowrap transition-all ${
                    selectedCategory === category.id
                      ? 'bg-[#4a90ff] text-white'
                      : 'bg-[#2d2d3d] text-[#a0a0b0] hover:text-white'
                  }`}
                  aria-pressed={selectedCategory === category.id}
                >
                  <Icon size={20} aria-hidden="true" />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Location Info */}
        <div className="bg-gradient-to-r from-[#4a90ff] to-[#6b4aff] rounded-3xl p-6 mb-6 shadow-xl">
          <div className="flex items-center gap-3 mb-2">
            <MapPin size={24} className="text-white" aria-hidden="true" />
            <h3 className="text-white">Your Location</h3>
          </div>
          <p className="text-white/90">Champ de Mars, Paris</p>
          <p className="text-white/70 text-sm mt-2">{nearbyPlaces.length} places nearby</p>
        </div>

        {/* Nearby Places */}
        <div className="space-y-4">
          <h3 className="text-white mb-4">Nearby Places</h3>
          
          {nearbyPlaces.map((place) => (
            <div
              key={place.id}
              className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] hover:border-[#4a90ff] transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-white mb-1">{place.name}</h4>
                  <div className="flex items-center gap-2 text-[#a0a0b0] text-sm mb-2">
                    <span>{place.type}</span>
                    <span>•</span>
                    <span>{place.distance}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-lg text-sm ${
                  place.isOpen 
                    ? 'bg-[#2ecc71] text-white' 
                    : 'bg-[#ff4757] text-white'
                }`}>
                  {place.isOpen ? 'Open' : 'Closed'}
                </div>
              </div>

              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(place.rating) ? 'text-[#f39c12] fill-[#f39c12]' : 'text-[#2d2d3d]'}
                    aria-hidden="true"
                  />
                ))}
                <span className="text-[#a0a0b0] text-sm ml-2">{place.rating}</span>
              </div>

              <p className="text-[#a0a0b0] mb-4">{place.description}</p>

              <div className="flex gap-3">
                <AccessibleButton
                  variant="primary"
                  size="md"
                  icon={Navigation}
                  fullWidth
                  onClick={() => navigate('/navigation')}
                >
                  Navigate
                </AccessibleButton>
                <AccessibleButton
                  variant="secondary"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/tourist-info')}
                >
                  Learn More
                </AccessibleButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
