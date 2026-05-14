import { Palette, Type, Eye, Accessibility } from 'lucide-react';

export function DesignSystemGuide() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-white mb-4">EyeGotYou Design System</h1>
        <p className="text-white/70">
          A comprehensive, accessibility-first design system for visually impaired users
        </p>
      </div>

      {/* Color Palette */}
      <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-2xl">
        <h2 className="text-white mb-6 flex items-center gap-3">
          <Palette size={28} className="text-teal-200" />
          Premium Tourism Color System
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="space-y-3">
            <div className="bg-teal-400 h-20 rounded-xl flex items-center justify-center">
              <span className="text-white">Primary</span>
            </div>
            <p className="text-white/70 text-sm">#14b8a6</p>
          </div>
          
          <div className="space-y-3">
            <div className="bg-cyan-500 h-20 rounded-xl flex items-center justify-center">
              <span className="text-white">Accent</span>
            </div>
            <p className="text-white/70 text-sm">#06b6d4</p>
          </div>
          
          <div className="space-y-3">
            <div className="bg-[#2ecc71] h-20 rounded-xl flex items-center justify-center">
              <span className="text-white">Success</span>
            </div>
            <p className="text-white/70 text-sm">#2ecc71</p>
          </div>
          
          <div className="space-y-3">
            <div className="bg-[#f39c12] h-20 rounded-xl flex items-center justify-center">
              <span className="text-white">Warning</span>
            </div>
            <p className="text-white/70 text-sm">#f39c12</p>
          </div>
          
          <div className="space-y-3">
            <div className="bg-[#ff4757] h-20 rounded-xl flex items-center justify-center">
              <span className="text-white">Danger</span>
            </div>
            <p className="text-white/70 text-sm">#ff4757</p>
          </div>
          
          <div className="space-y-3">
            <div className="bg-black/20 h-20 rounded-xl flex items-center justify-center border border-white/10">
              <span className="text-white">Secondary</span>
            </div>
            <p className="text-white/70 text-sm">Glass / Surface</p>
          </div>
        </div>

        <div className="mt-6 bg-black/20 rounded-xl p-4 border border-white/10">
          <p className="text-white mb-2">Contrast Ratio</p>
          <p className="text-white/70 text-sm">
            All color combinations meet WCAG AAA standards (7:1 contrast ratio minimum)
          </p>
        </div>
      </section>

      {/* Typography */}
      <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-2xl">
        <h2 className="text-white mb-6 flex items-center gap-3">
          <Type size={28} className="text-teal-200" />
          Typography Scale
        </h2>
        
        <div className="space-y-4">
          <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            <h1 className="text-white mb-2">Heading 1 - 2.5rem (40px)</h1>
            <p className="text-white/70 text-sm">Used for main page titles</p>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            <h2 className="text-white mb-2">Heading 2 - 2rem (32px)</h2>
            <p className="text-white/70 text-sm">Used for section headers</p>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            <h3 className="text-white mb-2">Heading 3 - 1.5rem (24px)</h3>
            <p className="text-white/70 text-sm">Used for card titles</p>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            <p className="text-white mb-2">Body Text - 1.125rem (18px)</p>
            <p className="text-white/70 text-sm">Default text size for optimal readability</p>
          </div>
        </div>

        <div className="mt-6 bg-black/20 rounded-xl p-4 border border-white/10">
          <p className="text-white mb-2">Line Height</p>
          <p className="text-white/70 text-sm">
            1.6 for body text, 1.3 for headings - ensures comfortable reading
          </p>
        </div>
      </section>

      {/* Touch Targets */}
        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-2xl">
        <h2 className="text-white mb-6 flex items-center gap-3">
            <Eye size={28} className="text-teal-200" />
          Touch Target Sizes
        </h2>
        
        <div className="space-y-4">
              <div className="bg-teal-400 rounded-2xl flex items-center justify-center text-white" style={{ minWidth: '80px', minHeight: '80px' }}>
            <div className="bg-[#4a90ff] rounded-2xl flex items-center justify-center text-white" style={{ minWidth: '80px', minHeight: '80px' }}>
              XL
            </div>
            <div>
                <p className="text-white/70 text-sm">Primary action buttons</p>
              <p className="text-[#a0a0b0] text-sm">Primary action buttons</p>
            </div>
          </div>
              <div className="bg-cyan-500 rounded-2xl flex items-center justify-center text-white" style={{ minWidth: '64px', minHeight: '64px' }}>
          <div className="flex items-center gap-4">
            <div className="bg-[#6b4aff] rounded-2xl flex items-center justify-center text-white" style={{ minWidth: '64px', minHeight: '64px' }}>
              LG
            </div>
                <p className="text-white/70 text-sm">Secondary action buttons</p>
              <p className="text-white">Large - 64px</p>
              <p className="text-[#a0a0b0] text-sm">Secondary action buttons</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-[#2ecc71] rounded-2xl flex items-center justify-center text-white" style={{ minWidth: '52px', minHeight: '52px' }}>
              MD
                <p className="text-white/70 text-sm">Standard buttons</p>
            <div>
              <p className="text-white">Medium - 52px</p>
              <p className="text-[#a0a0b0] text-sm">Standard buttons</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-[#f39c12] rounded-2xl flex items-center justify-center text-white" style={{ minWidth: '44px', minHeight: '44px' }}>
                <p className="text-white/70 text-sm">Meets WCAG minimum touch target</p>
            </div>
            <div>
              <p className="text-white">Small - 44px minimum</p>
              <p className="text-[#a0a0b0] text-sm">Meets WCAG minimum touch target</p>
            </div>
          </div>
            <p className="text-white/70 text-sm">

        <div className="mt-6 bg-[#2d2d3d] rounded-xl p-4">
          <p className="text-white mb-2">Accessibility Standard</p>
          <p className="text-[#a0a0b0] text-sm">
            All interactive elements are minimum 44x44px (WCAG 2.1 Level AAA)
          </p>
        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-2xl">
      </section>
            <Accessibility size={28} className="text-teal-200" />
      {/* Accessibility Features */}
      <section className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
        <h2 className="text-white mb-6 flex items-center gap-3">
          <Accessibility size={28} className="text-[#4a90ff]" />
            <div className="bg-black/20 rounded-xl p-4 border border-white/10">
        </h2>
              <p className="text-white/70 text-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#2d2d3d] rounded-xl p-4">
            <h3 className="text-white mb-2">Voice-First Design</h3>
            <p className="text-[#a0a0b0] text-sm">
            <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            </p>
              <p className="text-white/70 text-sm">
          
          <div className="bg-[#2d2d3d] rounded-xl p-4">
            <h3 className="text-white mb-2">Screen Reader Support</h3>
            <p className="text-[#a0a0b0] text-sm">
            <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            </p>
              <p className="text-white/70 text-sm">
          
          <div className="bg-[#2d2d3d] rounded-xl p-4">
            <h3 className="text-white mb-2">Keyboard Navigation</h3>
            <p className="text-[#a0a0b0] text-sm">
            <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            </p>
              <p className="text-white/70 text-sm">
          
          <div className="bg-[#2d2d3d] rounded-xl p-4">
            <h3 className="text-white mb-2">Audio Feedback</h3>
            <p className="text-[#a0a0b0] text-sm">
            <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            </p>
              <p className="text-white/70 text-sm">
          
          <div className="bg-[#2d2d3d] rounded-xl p-4">
            <h3 className="text-white mb-2">Adjustable Settings</h3>
            <p className="text-[#a0a0b0] text-sm">
            <div className="bg-black/20 rounded-xl p-4 border border-white/10">
            </p>
              <p className="text-white/70 text-sm">
          
          <div className="bg-[#2d2d3d] rounded-xl p-4">
            <h3 className="text-white mb-2">Offline First</h3>
            <p className="text-[#a0a0b0] text-sm">
              Core features work without internet
            </p>
          </div>
        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-2xl">
      </section>

      {/* Component Examples */}
      <section className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
        <h2 className="text-white mb-6">UI Components</h2>
        
                <button className="bg-teal-500 text-white px-6 py-3 rounded-2xl min-h-[52px]">
          <div>
            <p className="text-white mb-3">Button Variants</p>
                <button className="bg-cyan-500 text-white px-6 py-3 rounded-2xl min-h-[52px]">
              <button className="bg-[#4a90ff] text-white px-6 py-3 rounded-2xl min-h-[52px]">
                Primary
                <button className="bg-white/10 text-white px-6 py-3 rounded-2xl min-h-[52px] border border-white/10">
              <button className="bg-[#6b4aff] text-white px-6 py-3 rounded-2xl min-h-[52px]">
                Accent
              </button>
              <button className="bg-[#2d2d3d] text-white px-6 py-3 rounded-2xl min-h-[52px]">
                Secondary
              </button>
                <div className="bg-black/20 rounded-3xl p-6 border border-white/10">
                Success
                  <p className="text-white/70">Rounded corners, soft shadows</p>
              <button className="bg-[#ff4757] text-white px-6 py-3 rounded-2xl min-h-[52px]">
                <div className="bg-gradient-to-br from-teal-500/80 to-cyan-500/80 rounded-3xl p-6">
              </button>
            </div>
          </div>

          <div>
            <p className="text-white mb-3">Cards & Containers</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#2d2d3d] rounded-3xl p-6">
                <h3 className="text-white mb-2">Standard Card</h3>
                <p className="text-[#a0a0b0]">Rounded corners, soft shadows</p>
              </div>
              <div className="bg-gradient-to-br from-[#4a90ff] to-[#6b4aff] rounded-3xl p-6">
                <h3 className="text-white mb-2">Gradient Card</h3>
                <p className="text-white/90">For highlighting important content</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
