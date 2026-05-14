import { AlertCircle, Phone } from 'lucide-react';
import { useState } from 'react';

export function EmergencyButton() {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleEmergency = () => {
    // Simulate emergency call
    alert('Emergency services contacted!\n\nIn a real app, this would:\n- Share your location\n- Call emergency services\n- Notify emergency contacts');
    setShowConfirm(false);
  };

  return (
    <>
      <button
        onClick={() => setShowConfirm(true)}
        className="fixed top-6 right-6 z-40 bg-[#ff4757] text-white rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105"
        aria-label="Emergency assistance"
      >
        <AlertCircle size={28} />
      </button>

      {showConfirm && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setShowConfirm(false)}
        >
          <div 
            className="bg-[#1a1a24] rounded-3xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="alertdialog"
            aria-labelledby="emergency-title"
            aria-describedby="emergency-description"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#ff4757] rounded-full p-4">
                <AlertCircle size={32} className="text-white" />
              </div>
              <h2 id="emergency-title" className="text-white">Emergency Assistance</h2>
            </div>
            <p id="emergency-description" className="text-[#a0a0b0] mb-8">
              Are you sure you need emergency assistance? This will contact emergency services and share your location.
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleEmergency}
                className="flex-1 bg-[#ff4757] text-white rounded-xl py-4 flex items-center justify-center gap-2 hover:bg-[#e03747] transition-all"
              >
                <Phone size={24} />
                Call Emergency
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-[#2d2d3d] text-white rounded-xl py-4 hover:bg-[#3d3d4d] transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
