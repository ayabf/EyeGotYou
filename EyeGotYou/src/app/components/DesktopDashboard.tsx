import { useNavigate } from 'react-router';
import { 
  Camera, 
  Compass, 
  MapPin, 
  Headphones, 
  Settings, 
  Activity,
  TrendingUp,
  Clock,
  Star
} from 'lucide-react';
import { AccessibleButton } from './AccessibleButton';

export function DesktopDashboard() {
  const navigate = useNavigate();

  const recentActivities = [
    { id: '1', name: 'Eiffel Tower', action: 'Scanned', time: '5 min ago' },
    { id: '2', name: 'Louvre Museum', action: 'Navigated', time: '1 hour ago' },
    { id: '3', name: 'Notre-Dame', action: 'Explored', time: '2 hours ago' },
  ];

  const quickStats = [
    { label: 'Places Visited', value: '12', icon: MapPin, color: '#4a90ff' },
    { label: 'Total Distance', value: '5.2km', icon: TrendingUp, color: '#6b4aff' },
    { label: 'Audio Guides', value: '8', icon: Headphones, color: '#2ecc71' },
  ];

  return (
    <div className="hidden lg:grid lg:grid-cols-12 gap-6 h-screen p-6 bg-background">
      {/* Left Sidebar - Main Navigation */}
      <div className="col-span-3 bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] flex flex-col">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-[#4a90ff] rounded-full p-3">
              <Activity size={32} className="text-white" />
            </div>
            <div>
              <h2 className="text-white">EyeGotYou</h2>
              <p className="text-[#a0a0b0] text-sm">Dashboard</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <button
            onClick={() => navigate('/scan')}
            className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#2d2d3d] text-white transition-all text-left"
          >
            <Camera size={24} className="text-[#4a90ff]" />
            <span>Scan Environment</span>
          </button>
          
          <button
            onClick={() => navigate('/explore')}
            className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#2d2d3d] text-white transition-all text-left"
          >
            <Compass size={24} className="text-[#6b4aff]" />
            <span>Explore Nearby</span>
          </button>
          
          <button
            onClick={() => navigate('/navigation')}
            className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#2d2d3d] text-white transition-all text-left"
          >
            <MapPin size={24} className="text-[#2ecc71]" />
            <span>Navigation</span>
          </button>
          
          <button
            onClick={() => navigate('/audio-guide')}
            className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#2d2d3d] text-white transition-all text-left"
          >
            <Headphones size={24} className="text-[#f39c12]" />
            <span>Audio Guide</span>
          </button>
        </nav>

        <button
          onClick={() => navigate('/settings')}
          className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#2d2d3d] text-white transition-all text-left mt-auto"
        >
          <Settings size={24} className="text-[#a0a0b0]" />
          <span>Settings</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="col-span-6 overflow-y-auto space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-br from-[#4a90ff] to-[#6b4aff] rounded-3xl p-8 text-white">
          <h1 className="mb-3">Welcome Back!</h1>
          <p className="text-white/90 mb-6">
            Ready to explore? Choose an action to get started or continue your journey.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <AccessibleButton
              variant="secondary"
              size="lg"
              icon={Camera}
              fullWidth
              onClick={() => navigate('/scan')}
            >
              Quick Scan
            </AccessibleButton>
            <AccessibleButton
              variant="secondary"
              size="lg"
              icon={Compass}
              fullWidth
              onClick={() => navigate('/explore')}
            >
              Explore
            </AccessibleButton>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          {quickStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-[#1a1a24] rounded-2xl p-6 border border-[rgba(255,255,255,0.1)]"
              >
                <div
                  className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon size={24} style={{ color: stat.color }} />
                </div>
                <p className="text-[#a0a0b0] text-sm mb-1">{stat.label}</p>
                <p className="text-white text-2xl">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Clock size={24} className="text-[#4a90ff]" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-4 p-4 bg-[#2d2d3d] rounded-xl"
              >
                <div className="w-10 h-10 bg-[#4a90ff] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white">{activity.name}</p>
                  <p className="text-[#a0a0b0] text-sm">{activity.action}</p>
                </div>
                <span className="text-[#a0a0b0] text-sm">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Accessibility Tips */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
          <h3 className="text-white mb-4">Accessibility Features</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#2d2d3d] rounded-xl p-4">
              <h4 className="text-white mb-2">Voice Commands</h4>
              <p className="text-[#a0a0b0] text-sm">
                Use voice to navigate and control the app
              </p>
            </div>
            <div className="bg-[#2d2d3d] rounded-xl p-4">
              <h4 className="text-white mb-2">Audio Descriptions</h4>
              <p className="text-[#a0a0b0] text-sm">
                Detailed narration of your surroundings
              </p>
            </div>
            <div className="bg-[#2d2d3d] rounded-xl p-4">
              <h4 className="text-white mb-2">High Contrast</h4>
              <p className="text-[#a0a0b0] text-sm">
                Optimized colors for better visibility
              </p>
            </div>
            <div className="bg-[#2d2d3d] rounded-xl p-4">
              <h4 className="text-white mb-2">Offline Mode</h4>
              <p className="text-[#a0a0b0] text-sm">
                Works without internet connection
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Quick Info */}
      <div className="col-span-3 space-y-6">
        {/* Current Location */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <MapPin size={24} className="text-[#4a90ff]" />
            Current Location
          </h3>
          <div className="mb-4">
            <p className="text-white mb-1">Champ de Mars</p>
            <p className="text-[#a0a0b0] text-sm">Paris, France</p>
          </div>
          <div className="bg-[#2d2d3d] rounded-xl h-32 flex items-center justify-center">
            <MapPin size={48} className="text-[#4a90ff] opacity-50" />
          </div>
        </div>

        {/* Nearby Highlights */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Star size={24} className="text-[#f39c12]" />
            Nearby Highlights
          </h3>
          <div className="space-y-3">
            <div className="bg-[#2d2d3d] rounded-xl p-4">
              <p className="text-white mb-1">Eiffel Tower</p>
              <p className="text-[#a0a0b0] text-sm">550m away</p>
            </div>
            <div className="bg-[#2d2d3d] rounded-xl p-4">
              <p className="text-white mb-1">Louvre Museum</p>
              <p className="text-[#a0a0b0] text-sm">1.2km away</p>
            </div>
            <div className="bg-[#2d2d3d] rounded-xl p-4">
              <p className="text-white mb-1">Notre-Dame</p>
              <p className="text-[#a0a0b0] text-sm">800m away</p>
            </div>
          </div>
        </div>

        {/* Emergency */}
        <div className="bg-gradient-to-br from-[#ff4757] to-[#e03747] rounded-3xl p-6 text-white">
          <h3 className="mb-3">Emergency Assistance</h3>
          <p className="text-white/90 text-sm mb-4">
            Quickly contact emergency services or share your location
          </p>
          <button className="w-full bg-white text-[#ff4757] rounded-xl py-3 hover:bg-white/90 transition-all">
            Get Help
          </button>
        </div>
      </div>
    </div>
  );
}
