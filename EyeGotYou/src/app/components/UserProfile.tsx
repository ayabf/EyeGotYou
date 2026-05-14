import { User, MapPin, Star, Award, Calendar } from 'lucide-react';

interface UserProfileProps {
  onClose?: () => void;
}

export function UserProfile({ onClose }: UserProfileProps) {
  const userStats = {
    placesVisited: 12,
    totalDistance: '5.2km',
    audioGuidesUsed: 8,
    favoritePlaces: 3,
    memberSince: 'April 2026',
  };

  const achievements = [
    { id: '1', name: 'Explorer', description: 'Visited 10+ places', unlocked: true },
    { id: '2', name: 'Navigator', description: 'Completed 5 routes', unlocked: true },
    { id: '3', name: 'Culture Seeker', description: 'Used 10 audio guides', unlocked: false },
  ];

  return (
    <div className="bg-background min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white">Profile</h2>
          {onClose && (
            <button
              onClick={onClose}
              className="p-3 hover:bg-[#2d2d3d] rounded-xl transition-all text-white"
            >
              Close
            </button>
          )}
        </div>

        {/* Profile Card */}
        <div className="bg-gradient-to-br from-[#4a90ff] to-[#6b4aff] rounded-3xl p-6 mb-6 text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <User size={40} className="text-white" />
            </div>
            <div>
              <h3 className="text-white mb-1">Traveler</h3>
              <p className="text-white/80 text-sm">Paris Explorer</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-white/70 text-sm">Member Since</p>
              <p className="text-white">{userStats.memberSince}</p>
            </div>
            <div>
              <p className="text-white/70 text-sm">Total Distance</p>
              <p className="text-white">{userStats.totalDistance}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-[#1a1a24] rounded-2xl p-4 border border-[rgba(255,255,255,0.1)] text-center">
            <MapPin size={24} className="text-[#4a90ff] mx-auto mb-2" />
            <p className="text-white text-xl mb-1">{userStats.placesVisited}</p>
            <p className="text-[#a0a0b0] text-xs">Places</p>
          </div>
          
          <div className="bg-[#1a1a24] rounded-2xl p-4 border border-[rgba(255,255,255,0.1)] text-center">
            <Star size={24} className="text-[#f39c12] mx-auto mb-2" />
            <p className="text-white text-xl mb-1">{userStats.favoritePlaces}</p>
            <p className="text-[#a0a0b0] text-xs">Favorites</p>
          </div>
          
          <div className="bg-[#1a1a24] rounded-2xl p-4 border border-[rgba(255,255,255,0.1)] text-center">
            <Calendar size={24} className="text-[#2ecc71] mx-auto mb-2" />
            <p className="text-white text-xl mb-1">{userStats.audioGuidesUsed}</p>
            <p className="text-[#a0a0b0] text-xs">Guides</p>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Award size={24} className="text-[#f39c12]" />
            Achievements
          </h3>
          <div className="space-y-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`bg-[#2d2d3d] rounded-xl p-4 flex items-center gap-4 ${
                  !achievement.unlocked ? 'opacity-50' : ''
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    achievement.unlocked ? 'bg-[#f39c12]' : 'bg-[#1a1a24]'
                  }`}
                >
                  <Award size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white mb-1">{achievement.name}</p>
                  <p className="text-[#a0a0b0] text-sm">{achievement.description}</p>
                </div>
                {achievement.unlocked && (
                  <span className="text-[#2ecc71] text-sm">Unlocked</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
