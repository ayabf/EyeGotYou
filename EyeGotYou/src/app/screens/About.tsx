import { ArrowLeft, Eye, Shield, Globe, Zap, Heart, Users } from 'lucide-react';
import { useNavigate } from 'react-router';

export function About() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Eye,
      title: 'AI Vision',
      description: 'Advanced computer vision to detect and describe your surroundings in real-time',
      color: '#4a90ff',
    },
    {
      icon: Globe,
      title: 'Multilingual',
      description: 'Support for English, French, and Arabic with more languages coming soon',
      color: '#6b4aff',
    },
    {
      icon: Zap,
      title: 'Offline First',
      description: 'Core features work without internet, perfect for international travel',
      color: '#f39c12',
    },
    {
      icon: Shield,
      title: 'Privacy Focused',
      description: 'Your location and data stay on your device, no tracking',
      color: '#2ecc71',
    },
  ];

  const team = [
    {
      role: 'Vision',
      description: 'Empowering visually impaired travelers to explore the world independently',
    },
    {
      role: 'Mission',
      description: 'Making tourism accessible through cutting-edge AI and inclusive design',
    },
    {
      role: 'Values',
      description: 'Accessibility, Independence, Innovation, and Inclusivity',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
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
          <h2 className="text-white flex-1">About EyeGotYou</h2>
        </div>
      </div>

      <div className="p-6 pb-24 max-w-2xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="bg-gradient-to-br from-[#4a90ff] to-[#6b4aff] w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <Eye size={48} className="text-white" />
          </div>
          <h1 className="text-white mb-4">EyeGotYou</h1>
          <p className="text-[#a0a0b0] text-lg">
            Your trusted AI companion for accessible tourism
          </p>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h3 className="text-white mb-6 text-center">What Makes Us Special</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]"
                >
                  <div
                    className="w-14 h-14 rounded-2xl mb-4 flex items-center justify-center"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <Icon size={28} style={{ color: feature.color }} />
                  </div>
                  <h4 className="text-white mb-2">{feature.title}</h4>
                  <p className="text-[#a0a0b0]">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission */}
        <div className="bg-gradient-to-br from-[#4a90ff] to-[#6b4aff] rounded-3xl p-8 mb-12 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Heart size={32} />
            <h3 className="text-white">Our Story</h3>
          </div>
          <p className="text-white/90 leading-relaxed mb-4">
            EyeGotYou was born from a simple belief: everyone deserves to experience the world's 
            wonders, regardless of visual ability. We combine artificial intelligence with 
            human-centered design to create an assistant that truly understands the needs of 
            visually impaired travelers.
          </p>
          <p className="text-white/90 leading-relaxed">
            Every feature, from our high-contrast interface to our voice-first navigation, 
            is designed with accessibility at its core. We're not just building an app—we're 
            opening doors to independence and adventure.
          </p>
        </div>

        {/* Team Values */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Users size={28} className="text-[#4a90ff]" />
            <h3 className="text-white">Our Commitment</h3>
          </div>
          <div className="space-y-4">
            {team.map((item) => (
              <div key={item.role} className="bg-[#2d2d3d] rounded-xl p-4">
                <h4 className="text-white mb-2">{item.role}</h4>
                <p className="text-[#a0a0b0]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-[#1a1a24] rounded-2xl p-6 border border-[rgba(255,255,255,0.1)] text-center">
            <p className="text-[#4a90ff] text-3xl mb-2">10K+</p>
            <p className="text-[#a0a0b0] text-sm">Users</p>
          </div>
          <div className="bg-[#1a1a24] rounded-2xl p-6 border border-[rgba(255,255,255,0.1)] text-center">
            <p className="text-[#6b4aff] text-3xl mb-2">50+</p>
            <p className="text-[#a0a0b0] text-sm">Cities</p>
          </div>
          <div className="bg-[#1a1a24] rounded-2xl p-6 border border-[rgba(255,255,255,0.1)] text-center">
            <p className="text-[#2ecc71] text-3xl mb-2">3</p>
            <p className="text-[#a0a0b0] text-sm">Languages</p>
          </div>
        </div>

        {/* Version Info */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] text-center">
          <p className="text-white mb-2">Version 1.0.0</p>
          <p className="text-[#a0a0b0] text-sm mb-1">Built with accessibility in mind</p>
          <p className="text-[#a0a0b0] text-sm">© 2026 EyeGotYou. Making tourism accessible for all.</p>
        </div>
      </div>
    </div>
  );
}
