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
      <div className="min-h-screen p-6 text-white bg-transparent">
        <div className="max-w-5xl mx-auto grid gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Profile</h2>
            {onClose && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-xl hover:bg-white/15 transition-all"
              >
                Close
              </button>
            )}
          </div>

          <section className="rounded-3xl p-6 border border-white/15 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 bg-white/10 border border-white/20 rounded-full flex items-center justify-center">
                <User size={40} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-1">Traveler</h3>
                <p className="text-white/75 text-sm">Paris Explorer</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl p-4 bg-black/20 border border-white/10">
                <p className="text-white/70 text-sm">Member Since</p>
                <p className="text-white">April 2026</p>
              </div>
              <div className="rounded-2xl p-4 bg-black/20 border border-white/10">
                <p className="text-white/70 text-sm">Total Distance</p>
                <p className="text-white">5.2km</p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-3 gap-4">
            <div className="rounded-2xl p-4 border border-white/15 bg-white/8 backdrop-blur-xl text-center">
              <MapPin size={24} className="text-teal-200 mx-auto mb-2" />
              <p className="text-white text-xl mb-1">{userStats.placesVisited}</p>
              <p className="text-white/70 text-xs">Places</p>
            </div>
            <div className="rounded-2xl p-4 border border-white/15 bg-white/8 backdrop-blur-xl text-center">
              <Star size={24} className="text-teal-200 mx-auto mb-2" />
              <p className="text-white text-xl mb-1">{userStats.favoritePlaces}</p>
              <p className="text-white/70 text-xs">Favorites</p>
            </div>
            <div className="rounded-2xl p-4 border border-white/15 bg-white/8 backdrop-blur-xl text-center">
              <Calendar size={24} className="text-teal-200 mx-auto mb-2" />
              <p className="text-white text-xl mb-1">{userStats.audioGuidesUsed}</p>
              <p className="text-white/70 text-xs">Guides</p>
            </div>
          </section>

          <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Award size={24} className="text-teal-200" />
              Achievements
            </h3>
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`rounded-2xl p-4 flex items-center gap-4 border border-white/10 bg-black/20 ${
                    !achievement.unlocked ? 'opacity-50' : ''
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${achievement.unlocked ? 'bg-teal-500' : 'bg-white/10'}`}>
                    <Award size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white mb-1">{achievement.name}</p>
                    <p className="text-white/70 text-sm">{achievement.description}</p>
                  </div>
                  {achievement.unlocked && <span className="text-teal-200 text-sm">Unlocked</span>}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
