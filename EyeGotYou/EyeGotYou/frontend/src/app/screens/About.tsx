import { Eye, Shield, Globe, Zap, Heart, Users } from 'lucide-react';
import { useNavigate } from 'react-router';
import { TourismModuleLayout } from '../components/TourismModuleLayout';

export function About() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Eye,
      title: 'AI Vision',
      description: 'Advanced computer vision to detect and describe your surroundings in real-time',
      color: '#14b8a6',
    },
    {
      icon: Globe,
      title: 'Multilingual',
      description: 'Support for English, French, and Arabic with more languages coming soon',
      color: '#06b6d4',
    },
    {
      icon: Zap,
      title: 'Offline First',
      description: 'Core features work without internet, perfect for international travel',
      color: '#f59e0b',
    },
    {
      icon: Shield,
      title: 'Privacy Focused',
      description: 'Your location and data stay on your device, no tracking',
      color: '#10b981',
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
    <TourismModuleLayout
      title="About EyeGotYou"
      description="A cinematic AI tourism assistant built for accessibility, independence, and travel discovery."
      icon={<Eye size={22} className="text-teal-200" aria-hidden="true" />}
    >
      <div className="grid gap-6 max-w-5xl">
        <section className="rounded-3xl border border-white/15 bg-white/8 backdrop-blur-xl shadow-2xl p-6 md:p-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/10 border border-white/20 mb-6">
            <Eye size={48} className="text-teal-200" aria-hidden="true" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">EyeGotYou</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Your trusted AI companion for accessible tourism.</p>
        </section>

        <section className="grid md:grid-cols-2 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
                <div className="w-14 h-14 rounded-2xl mb-4 flex items-center justify-center bg-teal-400/15 border border-teal-200/20">
                  <Icon size={28} className="text-teal-200" />
                </div>
                <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                <p className="text-white/75">{feature.description}</p>
              </article>
            );
          })}
        </section>

        <section className="rounded-3xl p-6 md:p-8 border border-white/15 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center gap-3 mb-4">
            <Heart size={32} className="text-teal-200" />
            <h3 className="text-2xl font-bold">Our Story</h3>
          </div>
          <p className="text-white/85 leading-relaxed mb-4">
            EyeGotYou was born from a simple belief: everyone deserves to experience the world's wonders, regardless of visual ability.
            We combine artificial intelligence with human-centered design to create an assistant that truly understands the needs of visually impaired travelers.
          </p>
          <p className="text-white/85 leading-relaxed">
            Every feature, from our high-contrast interface to our voice-first navigation, is designed with accessibility at its core.
            We're not just building an app, we're opening doors to independence and adventure.
          </p>
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <Users size={28} className="text-teal-200" />
            <h3 className="text-2xl font-bold">Our Commitment</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {team.map((item) => (
              <div key={item.role} className="rounded-2xl p-4 bg-black/20 border border-white/10">
                <h4 className="text-white mb-2 font-semibold">{item.role}</h4>
                <p className="text-white/70 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-3 gap-4">
          <div className="rounded-2xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl text-center">
            <p className="text-teal-200 text-3xl mb-2 font-bold">10K+</p>
            <p className="text-white/70 text-sm">Users</p>
          </div>
          <div className="rounded-2xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl text-center">
            <p className="text-teal-200 text-3xl mb-2 font-bold">50+</p>
            <p className="text-white/70 text-sm">Cities</p>
          </div>
          <div className="rounded-2xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl text-center">
            <p className="text-teal-200 text-3xl mb-2 font-bold">3</p>
            <p className="text-white/70 text-sm">Languages</p>
          </div>
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-black/25 backdrop-blur-xl text-center">
          <p className="text-white mb-2">Version 1.0.0</p>
          <p className="text-white/70 text-sm mb-1">Built with accessibility in mind</p>
          <p className="text-white/70 text-sm">© 2026 EyeGotYou. Making tourism accessible for all.</p>
        </section>
      </div>
    </TourismModuleLayout>
  );
}
